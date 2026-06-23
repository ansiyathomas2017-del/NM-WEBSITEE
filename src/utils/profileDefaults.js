export function getProfileDefaults() {
  try {
    const user = JSON.parse(localStorage.getItem("gadget_wrap_user"));
    if (!user) {
      return { firstName: "", lastName: "", phone: "", email: "" };
    }

    const parts = (user.name || "").trim().split(/\s+/);
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ") || "";
    const identifier = (user.identifier || "").trim();
    const phone = /^\d{10}$/.test(identifier) ? identifier : "";
    const email = identifier.includes("@") ? identifier : "";

    return { firstName, lastName, phone, email };
  } catch {
    return { firstName: "", lastName: "", phone: "", email: "" };
  }
}
