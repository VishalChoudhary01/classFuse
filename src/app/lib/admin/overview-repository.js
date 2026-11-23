import { AUTH_COLLECTIONS, ensureAuthIndexes } from "@/app/lib/auth/auth-data";
import { ensureHistoryIndexes } from "@/app/lib/history/history-repository";
import { getDb } from "@/app/lib/mongodb";
import { ensureTestimonialIndexes } from "@/app/lib/testimonials/testimonial-repository";

export async function getAdminOverview() {
  await Promise.all([
    ensureAuthIndexes(),
    ensureHistoryIndexes(),
    ensureTestimonialIndexes(),
  ]);

  const db = await getDb();
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const profiles = db.collection(AUTH_COLLECTIONS.profiles);
  const histories = db.collection(AUTH_COLLECTIONS.histories);
  const testimonials = db.collection(AUTH_COLLECTIONS.testimonials);

  const [
    totalUsers,
    activeUsers,
    suspendedUsers,
    newUsersLast7Days,
    recentSignInsLast30Days,
    totalHistories,
    newHistoriesLast7Days,
    pendingTestimonials,
    approvedTestimonials,
    rejectedTestimonials,
    hiddenTestimonials,
  ] = await Promise.all([
    profiles.countDocuments({}),
    profiles.countDocuments({ status: "active" }),
    profiles.countDocuments({ status: "suspended" }),
    profiles.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
    profiles.countDocuments({ lastLoginAt: { $gte: thirtyDaysAgo } }),
    histories.countDocuments({}),
    histories.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
    testimonials.countDocuments({ status: "pending", withdrawnAt: null }),
    testimonials.countDocuments({ status: "approved", withdrawnAt: null }),
    testimonials.countDocuments({ status: "rejected", withdrawnAt: null }),
    testimonials.countDocuments({ status: "hidden", withdrawnAt: null }),
  ]);

  return {
    generatedAt: now,
    users: {
      total: totalUsers,
      active: activeUsers,
      suspended: suspendedUsers,
      newLast7Days: newUsersLast7Days,
      signedInLast30Days: recentSignInsLast30Days,
    },
    histories: {
      total: totalHistories,
      savedLast7Days: newHistoriesLast7Days,
    },
    testimonials: {
      pending: pendingTestimonials,
      approved: approvedTestimonials,
      rejected: rejectedTestimonials,
      hidden: hiddenTestimonials,
    },
    periods: {
      newUsers: "Rolling 7 days",
      recentSignIns: "Rolling 30 days based on lastLoginAt",
      savedHistories: "Rolling 7 days",
    },
  };
}
