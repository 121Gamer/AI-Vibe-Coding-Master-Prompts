# **💳 MODULE: SUBSCRIPTIONS & PAYMENTS (Stripe Engine)**

**TRIGGER:** Activate only when explicitly requested by user.

## **1\. 🏦 STRATEGY & PROVIDER**

* **Primary Engine:** **Stripe** (Billing & Subscriptions).  
* **Architecture:** "SaaS Platform" model.  
  * Users subscribe via Web/Customer Portal.  
  * Entitlements are synced to Firestore.  
  * Mobile App consumes these entitlements (Reader Mode).  
* **Mobile Note:** If In-App Purchases (IAP) are strictly required by Apple/Google policies, use **RevenueCat** as a wrapper. Otherwise, stick to Stripe Web Checkout for B2B/SaaS.

## **2\. 📊 PLAN STRUCTURE (The "Entitlements" JSON)**

Do not hardcode plans in code. Fetch them from a remote config (Firestore Remote Config or config/plans.ts).

**Schema Definition:**

type PlanTier \= 'free' | 'starter' | 'pro' | 'enterprise';

interface PlanFeatures {  
  id: string; // Stripe Price ID  
  tier: PlanTier;  
  limits: {  
    projects: number; // e.g., 3 vs Infinite  
    storage\_gb: number;  
    seats: number;  
  };  
  flags: {  
    can\_access\_analytics: boolean;  
    can\_use\_ai: boolean;  
    has\_priority\_support: boolean;  
  };  
}

## **3\. 🏗️ DATABASE EXTENSION**

Extend the users/{uid} document (managed by Security Module) with a subscription object.

* **Path:** users/{uid}  
* **Fields:**  
  {  
    "subscription": {  
      "status": "active", // active, trialing, past\_due, canceled  
      "planId": "price\_12345",  
      "tier": "pro",  
      "currentPeriodEnd": "timestamp",  
      "customerId": "cus\_98765" // Stripe Customer ID  
    }  
  }

## **4\. 🔄 BACKEND SYNC (Webhooks)**

**Critical:** Never trust the client. Sync status via **Cloud Functions**.

1. **createCheckoutSession:** Function to generate Stripe Checkout URL.  
2. **createPortalSession:** Function to generate Customer Portal URL (for upgrading/canceling).  
3. **stripeWebhook:** Listens for events:  
   * customer.subscription.created \-\> Update Firestore status & tier.  
   * customer.subscription.updated \-\> Update currentPeriodEnd.  
   * customer.subscription.deleted \-\> Downgrade user to free tier.  
   * invoice.payment\_failed \-\> Mark status as past\_due.

## **5\. 🧩 FRONTEND IMPLEMENTATION (The Hook)**

Create src/hooks/useEntitlement.ts to separate Billing Logic from Security Logic.

* **Usage:**  
  const { tier, limits, hasFeature } \= useEntitlement();

  // Example UI Logic  
  if (\!hasFeature('can\_access\_analytics')) {  
    return \<UpgradePaywall reason="Analytics is a Pro feature" /\>;  
  }

  if (currentProjects \>= limits.projects) {  
    return \<LimitReachedModal limit={limits.projects} /\>;  
  }

## **6\. 🤖 INSTRUCTION TO AGENT**

When this module is active:

1. **Install:** @stripe/stripe-react-native (Frontend) and stripe (Backend).  
2. **Guard:** Wrap "Premium Features" with the useEntitlement check, NOT just the Security Role check.  
3. **UI:** Always scaffold a "Pricing Page" and a "Billing Settings" section in the User Profile.