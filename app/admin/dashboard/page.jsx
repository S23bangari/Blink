"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import connectDb from "@/lib/connectDb";
import { heroSlides } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { fetchRomanticTrips } from "@/lib/api";
export default function AdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [adminName, setAdminName] = useState("");
  const [stats, setStats] = useState({
    heroSlides: 0,
    destinations: 0,
    packages: 0,
    internationalTrips: 0,
    domesticTrips: 0,
    honeymoonTrips: 0,
    upcomingTrips: 0,
    faq: 0,
  });

  useEffect(() => {
    const checkAuth = async () => {
      const res = await fetch("/api/admin/check-auth", {
        method: "GET",
      });

      if (res.ok) {
        const data = await res.json();
        setAdminName(data.user.name || "Admin");
        await fetchStats();
        setLoading(false);
        console.log("Admin authenticated", data.user.name);
      } else {
        router.push("/admin/login");
      }
    };

    checkAuth();
  }, [router]);

  const calculateTotalNoOfHeroSlides = async () => {
    try {
      const res = await fetch("/api/admin/slides");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating hero slides:", error);
      return 0;
    }
  };

  const calculateTotalNoOfDestinations = async () => {
    try {
      const res = await fetch("/api/admin/destination");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating destinations:", error);
      return 0;
    }
  };

  const calculateTotalNoOfPackages = async () => {
    try {
      const res = await fetch("/api/admin/packages");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating packages:", error);
      return 0;
    }
  };

  const calculateTotalNoOfInternationalTrips = async () => {
    try {
      const res = await fetch("/api/admin/destination/international");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating international trips:", error);
      return 0;
    }
  };

  const calculateTotalNoOfDomesticTrips = async () => {
    try {
      const res = await fetch("/api/admin/destination/domestic");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating domestic trips:", error);
      return 0;
    }
  };

  const calculateTotalNoOfHoneymoonTrips = async () => {
    try {
      const res = await fetch("/api/admin/packages/honeymoon");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating honeymoon trips:", error);
      return 0;
    }
  };

  const calculateTotalNoOfUpcomingTrips = async () => {
    try {
      const res = await fetch("/api/admin/packages/upcoming");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating upcoming trips:", error);
      return 0;
    }
  };

  const calculateTotalNoOfFaq = async () => {
    try {
      const res = await fetch("/api/admin/faq");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating FAQ:", error);
      return 0;
    }
  };

  const calculateTotalNoOfQueries = async () => {
    try {
      const res = await fetch("/api/admin/queries");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating queries:", error);
      return 0;
    }
  };

  const calculateTotalNoOfIslandTrips = async () => {
    try {
      const res = await fetch("/api/admin/packages/island");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating island trips:", error);
      return 0;
    }
  };

  const calculateTotalNoOfRomanticTrips = async () => {
    try {
      const res = await fetch("/api/admin/packages/romantic");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating romantic trips:", error);
      return 0;
    }
  };

  const calculateTotalNoOfAdaventureTrips = async () => {
    try {
      const res = await fetch("/api/admin/packages/adventure");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating adventure trips:", error);
      return 0;
    }
  };

  const calculateTotalNoOfNatureTrips = async () => {
    try {
      const res = await fetch("/api/admin/packages/nature");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating nature trips:", error);
      return 0;
    }
  };

  const calculateTotalNoOfBeachTrips = async () => {
    try {
      const res = await fetch("/api/admin/packages/beach");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating beach trips:", error);
      return 0;
    }
  };

  const calculateTotalNoOfWildlifeTrips = async () => {
    try {
      const res = await fetch("/api/admin/packages/wildlife");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating wildlife trips:", error);
      return 0;
    }
  };

  const calculateTotalNoOfHillStationTrips = async () => {
    try {
      const res = await fetch("/api/admin/packages/hillStation");
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    } catch (error) {
      console.error("Error calculating hill station trips:", error);
      return 0;
    }
  };

  const fetchStats = async () => {
    try {
      const heroSlidesCount = await calculateTotalNoOfHeroSlides();
      const destinations = await calculateTotalNoOfDestinations();
      const packages = await calculateTotalNoOfPackages();
      const internationalTrips = await calculateTotalNoOfInternationalTrips();
      const domesticTrips = await calculateTotalNoOfDomesticTrips();
      const honeymoonTrips = await calculateTotalNoOfHoneymoonTrips();
      const islandTrips = await calculateTotalNoOfIslandTrips();
      const romanticTrips = await calculateTotalNoOfRomanticTrips();
      const adventureTrips = await calculateTotalNoOfAdaventureTrips();
      const natureTrips = await calculateTotalNoOfNatureTrips();
      const beachTrips = await calculateTotalNoOfBeachTrips();
      const wildlifeTrips = await calculateTotalNoOfWildlifeTrips();
      const hillStationTrips = await calculateTotalNoOfHillStationTrips();
      const upcomingTrips = await calculateTotalNoOfUpcomingTrips();
      const faq = await calculateTotalNoOfFaq();
      const queries = await calculateTotalNoOfQueries();
      setStats({
        heroSlides: heroSlidesCount,
        destinations,
        packages,
        internationalTrips,
        domesticTrips,
        honeymoonTrips,
        upcomingTrips,
        islandTrips,
        romanticTrips,
        adventureTrips,
        natureTrips,
        beachTrips,
        wildlifeTrips,
        hillStationTrips,
        faq,
        queries,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        <Button disabled size="sm">
          <Spinner /> Loading...
        </Button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-6">
        <Header adminName={adminName} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <DashboardCard
            title="All Destinations"
            link="/admin/trips/destination"
            count={stats.destinations}
          />
          <DashboardCard
            title="Edit Destinations"
            link="/admin/trips/destination/edit"
            count={stats.destinations}
          />
          <DashboardCard
            title="All Packages"
            link="/admin/trips/packages"
            count={stats.packages}
          />
          <DashboardCard
            title="Edit Packages"
            link="/admin/trips/packages/edit"
            count={stats.packages}
          />
          <DashboardCard
            title="International Trips"
            link="/admin/trips/international"
            count={stats.internationalTrips}
          />
          <DashboardCard
            title="Domestic Trips"
            link="/admin/trips/domestic"
            count={stats.domesticTrips}
          />
          <DashboardCard
            title="Upcoming Packages"
            link="/admin/trips/upcoming"
            count={stats.upcomingTrips}
          />
          <DashboardCard
            title="Honeymoon Packages"
            link="/admin/trips/honeymoon"
            count={stats.honeymoonTrips}
          />
          <DashboardCard
            title="Island Packages"
            link="/admin/trips/island"
            count={stats.islandTrips}
          />
          <DashboardCard
            title="Romantic Packages"
            link="/admin/trips/romantic"
            count={stats.romanticTrips}
          />
          <DashboardCard
            title="Adventure Packages"
            link="/admin/trips/adventure"
            count={stats.adventureTrips}
          />
          <DashboardCard
            title="Nature Packages"
            link="/admin/trips/nature"
            count={stats.natureTrips}
          />
          <DashboardCard
            title="Beach Packages"
            link="/admin/trips/beach"
            count={stats.beachTrips}
          />
          <DashboardCard
            title="Wildlife Packages"
            link="/admin/trips/wildlife"
            count={stats.wildlifeTrips}
          />
          <DashboardCard
            title="Hill Station Packages"
            link="/admin/trips/hill-station"
            count={stats.hillStationTrips}
          />
          <DashboardCard title="FAQs" link="/admin/faq" count={stats.faq} />
          <DashboardCard
            title="Queries"
            link="/admin/queries"
            count={stats.queries}
          />
          <DashboardCard title="Manage your profile" link="/admin/profile" />
          <DashboardCard title="Create New Admin" link="/admin/create-admin" />
        </div>
      </main>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md p-6 hidden md:block">
      <h2 className="font-bold text-xl mb-6">Admin Panel</h2>
      <ul className="space-y-4">
        <li>
          <a href="/admin/dashboard" className="block hover:text-blue-600">
            Dashboard
          </a>
        </li>
        <li>
          <a
            href="/admin/trips/destination"
            className="block hover:text-blue-600"
          >
            Destinations
          </a>
        </li>
        <li>
          <a href="/admin/trips/packages" className="block hover:text-blue-600">
            Packages
          </a>
        </li>
        <li>
          <a href="/admin/faq" className="block hover:text-blue-600">
            FAQs
          </a>
        </li>
        <li>
          <a href="/admin/create-admin" className="block hover:text-blue-600">
            Create New Admin
          </a>
        </li>
        <li>
          <a href="/admin/logout" className="block text-red-500">
            Logout
          </a>
        </li>
      </ul>
    </aside>
  );
}

function Header({ adminName }) {
  return (
    <header className="flex justify-between items-center bg-white p-4 rounded-lg shadow">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="text-gray-700 font-medium">
        Welcome, <span className="font-bold text-blue-600">{adminName}</span>
      </p>
      <button
        onClick={async () => {
          await fetch("/api/admin/logout", { method: "POST" });
          window.location.href = "/admin/login";
        }}
        className="px-4 py-2 bg-red-600 text-white rounded"
      >
        Logout
      </button>
    </header>
  );
}

function DashboardCard({ title, link, count }) {
  return (
    <a
      href={link}
      className="p-6 bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-500 mt-2">Manage {title}</p>
      <p>
        No of {title} : {count}
      </p>
    </a>
  );
}
