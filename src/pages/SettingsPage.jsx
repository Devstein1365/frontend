import React, { useState } from "react";
import { Button, Input, Alert, Select, ConfirmModal } from "../components/ui";
import {
  FiUser,
  FiLock,
  FiBell,
  FiDatabase,
  FiDownload,
  FiTrash2,
} from "react-icons/fi";

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [showAlert, setShowAlert] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [alertConfig, setAlertConfig] = useState({
    type: "success",
    message: "",
  });

  // Profile Settings
  const [profileData, setProfileData] = useState({
    fullName: "John Doe",
    email: "john.doe@example.com",
    phone: "+234 123 456 7890",
    username: "johndoe",
  });

  // Password Settings
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    transactionAlerts: true,
    weeklyReports: false,
    budgetAlerts: true,
  });

  // Data & Privacy Settings
  const [dataSettings, setDataSettings] = useState({
    currency: "NGN",
    timezone: "Africa/Lagos",
    dateFormat: "DD/MM/YYYY",
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: value });
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({ ...passwordData, [name]: value });
  };

  const handleNotificationToggle = (key) => {
    setNotificationSettings({
      ...notificationSettings,
      [key]: !notificationSettings[key],
    });
  };

  const handleDataSettingChange = (e) => {
    const { name, value } = e.target;
    setDataSettings({ ...dataSettings, [name]: value });
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    // TODO: Send to backend API
    console.log("Profile updated:", profileData);
    setAlertConfig({
      type: "success",
      message: "Profile updated successfully!",
    });
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setAlertConfig({ type: "error", message: "Passwords do not match!" });
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
      return;
    }
    if (passwordData.newPassword.length < 6) {
      setAlertConfig({
        type: "error",
        message: "Password must be at least 6 characters!",
      });
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
      return;
    }
    // TODO: Send to backend API
    console.log("Password updated");
    setAlertConfig({
      type: "success",
      message: "Password changed successfully!",
    });
    setShowAlert(true);
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handleDataSettingsSubmit = (e) => {
    e.preventDefault();
    // TODO: Send to backend API
    console.log("Data settings updated:", dataSettings);
    setAlertConfig({
      type: "success",
      message: "Settings saved successfully!",
    });
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handleExportData = () => {
    // TODO: Implement data export (CSV/PDF)
    setAlertConfig({ type: "info", message: "Export feature coming soon!" });
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handleDeleteAccount = () => {
    setShowConfirm(true);
  };

  const confirmDeleteAccount = () => {
    // TODO: Send delete request to backend API
    console.log("Account deletion requested");
    setAlertConfig({
      type: "warning",
      message: "Account deletion initiated. You will be logged out.",
    });
    setShowAlert(true);
    setTimeout(() => {
      localStorage.removeItem("weaPath_token");
      window.location.href = "/auth";
    }, 3000);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: FiUser },
    { id: "password", label: "Password", icon: FiLock },
    { id: "notifications", label: "Notifications", icon: FiBell },
    { id: "data", label: "Data & Privacy", icon: FiDatabase },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#163C30]">Settings</h1>
        <p className="text-[#6A6A6A] mt-1">
          Manage your account preferences and settings
        </p>
      </div>

      {/* Alert */}
      {showAlert && (
        <Alert type={alertConfig.type} message={alertConfig.message} />
      )}

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-[#D9E8E4] overflow-hidden">
        <div className="flex border-b border-[#D9E8E4] overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "text-[#1E9F7C] border-b-2 border-[#1E9F7C] bg-[#F2FBF9]"
                    : "text-[#6A6A6A] hover:text-[#163C30] hover:bg-[#F4F8F7]"
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Profile Settings */}
          {activeTab === "profile" && (
            <form
              onSubmit={handleProfileSubmit}
              className="space-y-4 max-w-2xl"
            >
              <h3 className="text-lg font-semibold text-[#163C30] mb-4">
                Profile Information
              </h3>

              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Full Name
                </label>
                <Input
                  type="text"
                  name="fullName"
                  value={profileData.fullName}
                  onChange={handleProfileChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Email Address
                </label>
                <Input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Phone Number
                </label>
                <Input
                  type="tel"
                  name="phone"
                  value={profileData.phone}
                  onChange={handleProfileChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Username
                </label>
                <Input
                  type="text"
                  name="username"
                  value={profileData.username}
                  onChange={handleProfileChange}
                  required
                />
              </div>

              <Button type="submit" className="w-full md:w-auto">
                Save Changes
              </Button>
            </form>
          )}

          {/* Password Settings */}
          {activeTab === "password" && (
            <form
              onSubmit={handlePasswordSubmit}
              className="space-y-4 max-w-2xl"
            >
              <h3 className="text-lg font-semibold text-[#163C30] mb-4">
                Change Password
              </h3>

              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Current Password
                </label>
                <Input
                  type="password"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  New Password
                </label>
                <Input
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Confirm New Password
                </label>
                <Input
                  type="password"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>

              <Button type="submit" className="w-full md:w-auto">
                Update Password
              </Button>
            </form>
          )}

          {/* Notification Settings */}
          {activeTab === "notifications" && (
            <div className="space-y-4 max-w-2xl">
              <h3 className="text-lg font-semibold text-[#163C30] mb-4">
                Notification Preferences
              </h3>

              {[
                {
                  key: "emailNotifications",
                  label: "Email Notifications",
                  desc: "Receive notifications via email",
                },
                {
                  key: "transactionAlerts",
                  label: "Transaction Alerts",
                  desc: "Get notified for every transaction",
                },
                {
                  key: "weeklyReports",
                  label: "Weekly Reports",
                  desc: "Receive weekly financial summary",
                },
                {
                  key: "budgetAlerts",
                  label: "Budget Alerts",
                  desc: "Alerts when approaching budget limits",
                },
              ].map((setting) => (
                <div
                  key={setting.key}
                  className="flex items-center justify-between py-3 border-b border-[#D9E8E4]"
                >
                  <div>
                    <p className="font-medium text-[#163C30]">
                      {setting.label}
                    </p>
                    <p className="text-sm text-[#6A6A6A]">{setting.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNotificationToggle(setting.key)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      notificationSettings[setting.key]
                        ? "bg-[#1E9F7C]"
                        : "bg-[#D9E8E4]"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notificationSettings[setting.key]
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Data & Privacy Settings */}
          {activeTab === "data" && (
            <div className="space-y-6 max-w-2xl">
              <form onSubmit={handleDataSettingsSubmit} className="space-y-4">
                <h3 className="text-lg font-semibold text-[#163C30] mb-4">
                  Regional Settings
                </h3>

                <div>
                  <label className="block text-sm font-medium text-[#222E2A] mb-1">
                    Currency
                  </label>
                  <Select
                    name="currency"
                    value={dataSettings.currency}
                    onChange={handleDataSettingChange}
                    options={[
                      { value: "NGN", label: "Nigerian Naira (₦)" },
                      { value: "USD", label: "US Dollar ($)" },
                      { value: "GBP", label: "British Pound (£)" },
                      { value: "EUR", label: "Euro (€)" },
                    ]}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#222E2A] mb-1">
                    Timezone
                  </label>
                  <Select
                    name="timezone"
                    value={dataSettings.timezone}
                    onChange={handleDataSettingChange}
                    options={[
                      { value: "Africa/Lagos", label: "Africa/Lagos (WAT)" },
                      { value: "UTC", label: "UTC" },
                      {
                        value: "America/New_York",
                        label: "America/New York (EST)",
                      },
                      { value: "Europe/London", label: "Europe/London (GMT)" },
                    ]}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#222E2A] mb-1">
                    Date Format
                  </label>
                  <Select
                    name="dateFormat"
                    value={dataSettings.dateFormat}
                    onChange={handleDataSettingChange}
                    options={[
                      { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
                      { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
                      { value: "YYYY-MM-DD", label: "YYYY-MM-DD" },
                    ]}
                  />
                </div>

                <Button type="submit" className="w-full md:w-auto">
                  Save Settings
                </Button>
              </form>

              {/* Data Management */}
              <div className="pt-6 border-t border-[#D9E8E4]">
                <h3 className="text-lg font-semibold text-[#163C30] mb-4">
                  Data Management
                </h3>

                <div className="space-y-3">
                  <Button
                    onClick={handleExportData}
                    variant="secondary"
                    className="w-full md:w-auto flex items-center gap-2"
                  >
                    <FiDownload size={18} />
                    Export All Data
                  </Button>

                  <div className="pt-4 border-t border-[#D9E8E4]">
                    <h4 className="font-semibold text-[#F31260] mb-2">
                      Danger Zone
                    </h4>
                    <p className="text-sm text-[#6A6A6A] mb-3">
                      Once you delete your account, there is no going back.
                      Please be certain.
                    </p>
                    <Button
                      onClick={handleDeleteAccount}
                      className="bg-[#F31260] hover:bg-[#C10048] flex items-center gap-2"
                    >
                      <FiTrash2 size={18} />
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirm Delete Account Modal */}
      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmDeleteAccount}
        title="Delete Account"
        message="Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently lost!"
        confirmText="Delete Account"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default SettingsPage;
