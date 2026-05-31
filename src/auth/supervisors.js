/**
 * Company-issued supervisor accounts only.
 * New users cannot register — credentials are distributed by HALO admin.
 */
export const COMPANY_SUPERVISORS = [
  {
    id: "HALO-SUP-001",
    password: "HALO@2026#Secure",
    name: "Rajesh Kumar",
  },
  {
    id: "HALO-SUP-002",
    password: "HALO@2026#Secure",
    name: "Priya Nair",
  },
  {
    id: "HALO-SUP-003",
    password: "HALO@2026#Secure",
    name: "Arun Mehta",
  },
];

export function findSupervisor(supervisorId, password) {
  const normalizedId = supervisorId.trim().toUpperCase();
  return COMPANY_SUPERVISORS.find(
    (s) =>
      s.id.toUpperCase() === normalizedId && s.password === password
  );
}
