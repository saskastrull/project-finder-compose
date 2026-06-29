import { jwtDecode } from "jwt-decode";

// Defines the expected structure of the decoded JWT payload
interface JwtPayload {
  role: string;
}

// Retrieves the user role from the JWT token stored in localStorage
// Returns null as role if token is missing or invalid
export function getUserRole(): string | null {
  const token = localStorage.getItem("token");

  if (!token) return null;

  try {
    const decoded = jwtDecode<JwtPayload>(token);
    return decoded.role;
  } catch {
    return null;
  }
}