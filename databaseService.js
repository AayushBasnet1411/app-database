// databaseService.js
import { database } from "./firebaseConfig";
import { ref, set, get, update, remove } from "firebase/database";

// Save user profile to database
export const saveUserProfile = async (userId, userData) => {
  try {
    const userRef = ref(database, `users/${userId}`);
    await set(userRef, {
      ...userData,
      createdAt: new Date().toISOString(),
    });
    console.log("User profile saved successfully");
    return true;
  } catch (error) {
    console.error("Error saving user profile:", error);
    throw error;
  }
};

// Get user profile from database
export const getUserProfile = async (userId) => {
  try {
    const userRef = ref(database, `users/${userId}`);
    const snapshot = await get(userRef);
    if (snapshot.exists()) {
      return snapshot.val();
    } else {
      console.log("No user data found");
      return null;
    }
  } catch (error) {
    console.error("Error getting user profile:", error);
    throw error;
  }
};

// Update user profile
export const updateUserProfile = async (userId, userData) => {
  try {
    const userRef = ref(database, `users/${userId}`);
    await update(userRef, {
      ...userData,
      updatedAt: new Date().toISOString(),
    });
    console.log("User profile updated successfully");
    return true;
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
};

// Save medicine reminder
export const saveMedicineReminder = async (userId, reminderId, reminderData) => {
  try {
    const reminderRef = ref(database, `users/${userId}/medicines/${reminderId}`);
    await set(reminderRef, {
      ...reminderData,
      createdAt: new Date().toISOString(),
    });
    console.log("Medicine reminder saved successfully");
    return true;
  } catch (error) {
    console.error("Error saving medicine reminder:", error);
    throw error;
  }
};

// Get all medicine reminders for a user
export const getMedicineReminders = async (userId) => {
  try {
    const remindersRef = ref(database, `users/${userId}/medicines`);
    const snapshot = await get(remindersRef);
    if (snapshot.exists()) {
      return snapshot.val();
    } else {
      return {};
    }
  } catch (error) {
    console.error("Error getting medicine reminders:", error);
    throw error;
  }
};

// Delete medicine reminder
export const deleteMedicineReminder = async (userId, reminderId) => {
  try {
    const reminderRef = ref(database, `users/${userId}/medicines/${reminderId}`);
    await remove(reminderRef);
    console.log("Medicine reminder deleted successfully");
    return true;
  } catch (error) {
    console.error("Error deleting medicine reminder:", error);
    throw error;
  }
};

// Save emergency contact
export const saveEmergencyContact = async (userId, contactId, contactData) => {
  try {
    const contactRef = ref(database, `users/${userId}/emergencyContacts/${contactId}`);
    await set(contactRef, {
      ...contactData,
      createdAt: new Date().toISOString(),
    });
    console.log("Emergency contact saved successfully");
    return true;
  } catch (error) {
    console.error("Error saving emergency contact:", error);
    throw error;
  }
};

// Get emergency contacts
export const getEmergencyContacts = async (userId) => {
  try {
    const contactsRef = ref(database, `users/${userId}/emergencyContacts`);
    const snapshot = await get(contactsRef);
    if (snapshot.exists()) {
      return snapshot.val();
    } else {
      return {};
    }
  } catch (error) {
    console.error("Error getting emergency contacts:", error);
    throw error;
  }
};

// Save helper request
export const saveHelperRequest = async (userId, requestId, requestData) => {
  try {
    const requestRef = ref(database, `users/${userId}/helperRequests/${requestId}`);
    await set(requestRef, {
      ...requestData,
      createdAt: new Date().toISOString(),
      status: "pending",
    });
    console.log("Helper request saved successfully");
    return true;
  } catch (error) {
    console.error("Error saving helper request:", error);
    throw error;
  }
};

// Get helper requests
export const getHelperRequests = async (userId) => {
  try {
    const requestsRef = ref(database, `users/${userId}/helperRequests`);
    const snapshot = await get(requestsRef);
    if (snapshot.exists()) {
      return snapshot.val();
    } else {
      return {};
    }
  } catch (error) {
    console.error("Error getting helper requests:", error);
    throw error;
  }
};