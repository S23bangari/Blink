{
  /* Fetch all Destinations */
}
export const fetchDestinations = async () => {
  try {
    const res = await fetch("/api/admin/destination", {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Error fetching destinations:", res.status, res.statusText);
      return [];
    }

    const data = await res.json();

    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching destinations:", error);
    return [];
  }
};

{
  /* Create a new Destination */
}
export const createDestination = async (destinationData, token) => {
  try {
    const res = await fetch("/api/admin/destination", {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(destinationData),
    });

    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error creating destination:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Update an existing Destination */
}
export const updateDestination = async (id, destinationData, token) => {
  try {
    const res = await fetch(`/api/admin/destination/${id}`, {
      method: "PUT",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(destinationData),
    });

    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error updating destination:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Delete an existing Destination */
}
export const deleteDestination = async (id, token) => {
  try {
    const res = await fetch(`/api/admin/destination/${id}`, {
      method: "DELETE",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error deleting destination:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Fetch all Packages*/
}
export const fetchPackages = async () => {
  try {
    const res = await fetch("/api/admin/packages");

    if (!res.ok) {
      console.error("Error fetching packages:", res.status, res.statusText);
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : data.packages || [];
  } catch (error) {
    console.error("Error fetching packages:", error);
    return [];
  }
};

{
  /* Create a new Package */
}
export const createPackage = async (packageData, token) => {
  try {
    const res = await fetch("/api/admin/packages", {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(packageData),
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error creating package:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Update an existing Package */
}
export const updatePackage = async (id, packageData, token) => {
  try {
    const res = await fetch(`/api/admin/packages/${id}`, {
      method: "PUT",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(packageData),
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error updating package:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Delete an existing Package */
}
export const deletePackage = async (id, token) => {
  try {
    const res = await fetch(`/api/admin/packages/${id}`, {
      method: "DELETE",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error deleting package:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Fetch all FAQs */
}
export const fetchFaqs = async () => {
  try {
    const res = await fetch("/api/admin/faq");

    if (!res.ok) {
      console.error("Error fetching FAQs:", res.status, res.statusText);
      return [];
    }

    const data = await res.json();
    // Ensure data is an array
    return Array.isArray(data) ? data : data.faqs || [];
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    return [];
  }
};

{
  /* Create a new FAQ */
}
export const createFaq = async (question, answer, token) => {
  try {
    const res = await fetch("/api/admin/faq", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ question, answer }),
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error creating FAQ:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Update an existing FAQ */
}
export const updateFaq = async (id, question, answer, token) => {
  try {
    const res = await fetch(`/api/admin/faq/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ question, answer }),
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error updating FAQ:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Delete an existing FAQ */
}
export const deleteFaq = async (id, token) => {
  try {
    const res = await fetch(`/api/admin/faq/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error deleting FAQ:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Fetch all Hero Slides */
}
export const fetchHeroSlides = async () => {
  try {
    const res = await fetch("/api/admin/slides");

    if (!res.ok) {
      console.error("Error fetching hero slides:", res.status, res.statusText);
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : data.slides || [];
  } catch (error) {
    console.error("Error fetching hero slides:", error);
    return [];
  }
};

{
  /* Create a new Hero Slide */
}
export const createHeroSlide = async (slideData, token) => {
  try {
    const res = await fetch("/api/admin/slides", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(slideData),
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error creating hero slide:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Delete an existing Hero Slide */
}
export const deleteHeroSlide = async (id, token) => {
  try {
    const res = await fetch(`/api/admin/slides/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error deleting hero slide:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Update an existing Hero Slide */
}
export const updateHeroSlide = async (id, slideData, token) => {
  try {
    const res = await fetch(`/api/admin/slides/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(slideData),
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error updating hero slide:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Fetch upcoming trips */
}
export const fetchUpcomingTrips = async () => {
  try {
    const res = await fetch("/api/admin/packages/upcoming");

    if (!res.ok) {
      console.error(
        "Error fetching upcoming trips:",
        res.status,
        res.statusText
      );
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching upcoming trips:", error);
    return [];
  }
};

{
  /* Fetch honeymoon trips */
}
export const fetchHoneymoonTrips = async () => {
  try {
    const res = await fetch("/api/admin/packages/honeymoon");

    if (!res.ok) {
      console.error(
        "Error fetching honeymoon trips:",
        res.status,
        res.statusText
      );
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching honeymoon trips:", error);
    return [];
  }
};
{
  /* Fetch island trips */
}
export const fetchIslandTrips = async () => {
  try {
    const res = await fetch("/api/admin/packages/island");

    if (!res.ok) {
      console.error("Error fetching island trips:", res.status, res.statusText);
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching island trips:", error);
    return [];
  }
};

{
  /* Fetch Romantic Trips */
}
export const fetchRomanticTrips = async () => {
  try {
    const res = await fetch("/api/admin/packages/romantic");
    if (!res.ok) {
      console.error(
        "Error fetching romantic trips:",
        res.status,
        res.statusText
      );
      return [];
    }
    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching romantic trips:", error);
    return [];
  }
};

{
  /* Fetch adventure trips */
}
export const fetchAdventureTrips = async () => {
  try {
    const res = await fetch("/api/admin/packages/adventure");
    if (!res.ok) {
      console.error(
        "Error fetching adventure trips:",
        res.status,
        res.statusText
      );
      return [];
    }
    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching adventure trips:", error);
    return [];
  }
};

{
  /* Fetch Nature trips */
}
export const fetchNatureTrips = async () => {
  try {
    const res = await fetch("/api/admin/packages/nature");
    if (!res.ok) {
      console.error("Error fetching nature trips:", res.status, res.statusText);
      return [];
    }
    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching nature trips:", error);
    return [];
  }
};

{
  /* Fetch Beach trips */
}
export const fetchBeachTrips = async () => {
  try {
    const res = await fetch("/api/admin/packages/beach");
    if (!res.ok) {
      console.error("Error fetching beach trips:", res.status, res.statusText);
      return [];
    }
    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching beach trips:", error);
    return [];
  }
};

{
  /* Fetch Wildlife trips */
}
export const fetchWildlifeTrips = async () => {
  try {
    const res = await fetch("/api/admin/packages/wildlife");
    if (!res.ok) {
      console.error(
        "Error fetching wildlife trips:",
        res.status,
        res.statusText
      );
      return [];
    }
    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching wildlife trips:", error);
    return [];
  }
};

{
  /* Fetch Hill Station trips */
}
export const fetchHillStationTrips = async () => {
  try {
    const res = await fetch("/api/admin/packages/hillStation");
    if (!res.ok) {
      console.error(
        "Error fetching hill station trips:",
        res.status,
        res.statusText
      );
      return [];
    }
    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching hill station trips:", error);
    return [];
  }
};

{
  /* Fetch international trips */
}
export const fetchInternationalTrips = async () => {
  try {
    const res = await fetch("/api/admin/destination/international");

    if (!res.ok) {
      console.error(
        "Error fetching international trips:",
        res.status,
        res.statusText
      );
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching international trips:", error);
    return [];
  }
};

{
  /* Fetch domestic trips */
}
export const fetchDomesticTrips = async () => {
  try {
    const res = await fetch("/api/admin/destination/domestic");

    if (!res.ok) {
      console.error(
        "Error fetching domestic trips:",
        res.status,
        res.statusText
      );
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : data.trips || [];
  } catch (error) {
    console.error("Error fetching domestic trips:", error);
    return [];
  }
};

{
  /* Fetch admin profile */
}
export const fetchProfile = async (token) => {
  try {
    const res = await fetch("/api/admin/profile", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error fetching profile:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Update admin profile (name and/or password) */
}
export const updateProfile = async (token, profileData) => {
  try {
    const res = await fetch("/api/admin/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(profileData),
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error updating profile:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Fetch Queries */
}
export const fetchQueries = async (token) => {
  try {
    const res = await fetch("/api/query", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error fetching queries:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Update Query Status */
}
export const updateQueryStatus = async (id, status, token) => {
  try {
    const res = await fetch(`/api/query/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error updating query status:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Delete a Query */
}
export const deleteQuery = async (id, token) => {
  try {
    const res = await fetch("/api/query", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id }),
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error deleting query:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /* Fetch a single Query by ID */
}
export const fetchQueryById = async (id, token) => {
  try {
    const res = await fetch(`/api/query/${id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error fetching query by ID:", error);
    return { ok: false, data: { error: error.message } };
  }
};

{
  /*Create a new Query */
}
export const createQuery = async (queryData) => {
  try {
    const res = await fetch("/api/query", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(queryData),
    });
    return { ok: res.ok, data: await res.json() };
  } catch (error) {
    console.error("Error creating query:", error);
    return { ok: false, data: { error: error.message } };
  }
};
