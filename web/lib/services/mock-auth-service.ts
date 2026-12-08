import { mockUser } from "@/lib/mock-data/mock-user";
import type { User } from "@/types/user";

const MOCK_LATENCY_MS = 800;

export async function signInWithGoogleMock(): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  return mockUser;
}
