# **🛡️ MODULE: ADVANCED SECURITY & RBAC (Role-Based Access Control)**

**TRIGGER:** Activate only when explicitly requested by user.

## **1\. 🔐 AUTHENTICATION STRATEGY**

* **Provider:** Firebase Auth.  
* **Methods:** Google Sign-In (Primary), Email Link/Passwordless (Secondary).  
* **MFA:** Enable Multi-Factor Authentication for 'Deletor' and 'Admin' roles.

## **2\. 👮‍♂️ PERMISSION LEVELS (The 5 Tiers)**

Implement a standardized Permission System for every Feature Module.

| Level | Role Name | Capability | UI Behavior |
| :---- | :---- | :---- | :---- |
| **0** | **None** | No Access | Component Hidden / 404\. |
| **1** | **Viewer** | Read-Only | Data visible, Inputs disabled/grayed out. |
| **2** | **Editor** | Read-Write | Can CREATE and UPDATE data. **Cannot DELETE**. |
| **3** | **Deletor** | Manager | Can Read, Write, and **DELETE** data. |
| **4** | **Admin** | Owner | Full Access \+ Access to "Config Panel" & User Roles. |

## **3\. 🏗️ ARCHITECTURE & DATABASE**

* **Firestore Schema:**  
  * users/{uid} document must contain a role field (Global Role) AND a permissions map (Per-feature overrides).  
  * Example: { role: 'viewer', permissions: { 'inventory': 3, 'billing': 0 } }  
* **Security Rules:** Firestore Rules must strictly enforce these levels.  
  * allow read: if getUserLevel('feature') \>= 1;  
  * allow create, update: if getUserLevel('feature') \>= 2;  
  * allow delete: if getUserLevel('feature') \>= 3;

## **4\. 🧩 FRONTEND IMPLEMENTATION (React Native/Expo)**

* **The Hook:** Create src/hooks/useAccess.ts.  
  * Usage: const { canEdit, canDelete, isAdmin } \= useAccess('feature\_name');  
* **The Guard Component:** Create src/components/auth/FeatureGuard.tsx.  
  * Usage: \<FeatureGuard feature="billing" level={3}\> \<DeleteButton /\> \</FeatureGuard\>

## **5\. 🎛️ THE ADMIN PANEL**

Create a dedicated route: /app/admin/users.

* **Functionality:**  
  * List all users.  
  * Dropdown to assign Global Roles (Levels 0-4).  
  * "Advanced" view to override permissions per feature.  
  * Audit Log: Track who deleted what (Mandatory for Level 3 actions).

## **6\. 🤖 INSTRUCTION TO AGENT**

When building ANY new feature (e.g., "Products"), automatically implement the useAccess('products') hook in the UI logic.

* Hide "Edit" buttons if Level \< 2\.  
* Hide "Delete" buttons if Level \< 3\.  
* Hide "Settings" buttons if Level \< 4\.