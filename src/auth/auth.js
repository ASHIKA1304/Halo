const SESSION_KEY = "halo_supervisor_session";

export function getSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return Boolean(getSession()?.id);
}

export function loginSupervisor(supervisor) {
  sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      id: supervisor.id,
      name: supervisor.name,
      loginAt: new Date().toISOString(),
    })
  );
}

export function logoutSupervisor() {
  sessionStorage.removeItem(SESSION_KEY);
}
