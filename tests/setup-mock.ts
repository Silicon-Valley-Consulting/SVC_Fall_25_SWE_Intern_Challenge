import { beforeAll, afterAll, beforeEach, afterEach } from "vitest";
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";

// Mock server for external API calls
export const mockServer = setupServer(
  // Mock Reddit OAuth token endpoint
  http.post("https://www.reddit.com/api/v1/access_token", () => {
    return HttpResponse.json({
      access_token: "mock_reddit_token",
      token_type: "bearer",
      expires_in: 3600,
    });
  }),

  // Mock Reddit user verification endpoint
  http.get("https://oauth.reddit.com/user/:username/about", ({ params }) => {
    const { username } = params;

    // Mock verified users - include real usernames that should be verified
    const verifiedUsers = ["testuser", "validuser", "reddituser", "austrie"];

    if (verifiedUsers.includes(username as string)) {
      return HttpResponse.json({
        kind: "t2",
        data: {
          name: username,
          id: "2_test123",
        },
      });
    }

    // Return 404 for non-existent users
    return new HttpResponse(null, { status: 404 });
  }),
);

// Global test setup
beforeAll(async () => {
  // Start the mock server with permissive configuration
  mockServer.listen({ onUnhandledRequest: "bypass" });

  // Set test environment variables
  process.env.NODE_ENV = "test";
  process.env.REDDIT_CLIENT_ID = "iL9i4Xay2kCPtdZwU2lfUA";
  process.env.REDDIT_CLIENT_SECRET = "Geofa7JxOHaKBCh66esOQ94F_GHp7w";
  process.env.PING_MESSAGE = "test ping";
  
  // Mock database URL to prevent real connections
  process.env.DATABASE_URL = "postgresql://mock:mock@localhost:5432/mock";
  process.env.TEST_DATABASE_URL = "postgresql://mock:mock@localhost:5432/mock";

  console.log("🧪 Mock test environment initialized");
});

afterAll(async () => {
  // Close mock server
  mockServer.close();

  console.log("Mock test environment cleaned up");
});

// Per-test setup
beforeEach(async () => {
  // Reset MSW handlers
  mockServer.resetHandlers();
});

afterEach(async () => {
  // No database cleanup needed for mock tests
});
