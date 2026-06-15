export const isAuthenticated = () => {
  if (localStorage.getItem("gadget_wrap_auth") !== "true") return false;

  try {
    const user = JSON.parse(localStorage.getItem("gadget_wrap_user"));
    return Boolean(user?.name && user?.identifier);
  } catch {
    return false;
  }
};

export const signOut = () => {
  localStorage.removeItem("gadget_wrap_auth");
  localStorage.removeItem("gadget_wrap_user");
};
