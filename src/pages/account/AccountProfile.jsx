import AccountLayout from "../../components/account/AccountLayout";
import { getProfileDefaults } from "../../utils/profileDefaults";
import "./accountProfile.css";

export default function AccountProfile() {
  const profile = getProfileDefaults();

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("gadget_wrap_user"));
  } catch {
    user = null;
  }

  return (
    <AccountLayout activeNav="profile">
      <section className="acct-profile-panel">
        <header className="acct-profile-header">
          <h1>USER PROFILE</h1>
        </header>
        <div className="acct-profile-divider" />
        <dl className="acct-profile-details">
          <div>
            <dt>Full Name</dt>
            <dd>{user?.name || "—"}</dd>
          </div>
          <div>
            <dt>Email / Mobile</dt>
            <dd>{user?.identifier || "—"}</dd>
          </div>
          <div>
            <dt>First Name</dt>
            <dd>{profile.firstName || "—"}</dd>
          </div>
          <div>
            <dt>Last Name</dt>
            <dd>{profile.lastName || "—"}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{profile.phone || "—"}</dd>
          </div>
        </dl>
      </section>
    </AccountLayout>
  );
}
