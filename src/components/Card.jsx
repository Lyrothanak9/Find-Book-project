import { StarIcon as StarOutline } from "@heroicons/react/24/outline";
import { StarIcon as StarSolid } from "@heroicons/react/24/solid";
import React, { useEffect, useState } from "react";

const escapeXml = (str) =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const toHttps = (url) => (url ? url.replace(/^http:\/\//i, "https://") : "");

const Card = ({ searchQuery }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const generatePageNumber = (totalPages) => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchBooks = async () => {
      // Use a sensible default when no searchQuery is provided so initial load shows books
      const query = (searchQuery || "").toString().trim() || "bestsellers";
      try {
        // Reset to first page on a new search
        setCurrentPage(1);
        setLoading(true);
        setError(null);
        const response = await fetch(
          `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
            query
          )}&maxResults=35&key=AIzaSyAtZxon2bKZvQUnvW-n1KSxScTAa9cLO3I`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch books (HTTP ${response.status})`);
        }

        const data = await response.json();

        const mappedBooks =
          data.items?.map((item) => {
            const info = item.volumeInfo || {};
            const rawImage =
              info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail || "";
            return {
              id: item.id,
              title: info.title || "Untitled",
              authors: info.authors?.join(", ") || "Unknown Author",
              categories: info.categories?.join(", ") || "General",
              rating: info.averageRating || 0,
              pageCount: info.pageCount || "N/A",
              printType: info.printType || "Unknown",
              ratingsCount: info.ratingsCount || 0,
              imageUrl: toHttps(rawImage),
              description: info.description || "",
              infoLink: toHttps(info.infoLink) || "#",
            };
          }) || [];

        let limitedBooks = mappedBooks.slice(0, 35);
        // Ensure there's at least 10 items shown so the UI grid isn't empty
        const missingCount = Math.max(0, 10 - limitedBooks.length);
        if (missingCount > 0) {
          const start = limitedBooks.length;
          const dummyBooks = Array.from({ length: missingCount }, (_, i) => ({
            id: `dummy-${start + i}`,
            dummy: true,
          }));
          limitedBooks = [...limitedBooks, ...dummyBooks];
        }

        setBooks(limitedBooks);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Error fetching books:", err);
        setError(err.message || "Unable to load books right now.");
        setBooks([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchBooks();

    return () => controller.abort();
  }, [searchQuery, retryCount]);


  const totalPages = Math.max(1, Math.ceil(books.length / itemsPerPage));
  useEffect(() => {
    // Clamp current page when books change
    setCurrentPage((p) => Math.min(Math.max(1, p), totalPages));
  }, [books.length, totalPages]);

  const paginatedBooks = books.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );


  const getPlaceholder = (title) => {
    const safeTitle = (title || "").trim() || "?";
    const initials = escapeXml(
      safeTitle
        .split(/\s+/)
        .slice(0, 3)
        .map((word) => word[0]?.toUpperCase() || "")
        .join("") || "?"
    );
    return `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900">
        <rect width="100%" height="100%" fill="#2D3748"/>
        <text x="50%" y="50%" fill="#4A5568" font-family="monospace" font-size="80" 
              text-anchor="middle" dominant-baseline="middle">${initials}</text>
      </svg>`
    )}`;
  };

  if (loading) {
    return (
      <section id="hero" className="scroll-mt-20 min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-6">
        <div className="max-w-7xl mx-auto animate-pulse grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-64 md:h-96 bg-gray-800/50 rounded-xl md:rounded-2xl backdrop-blur-lg"
            />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section
        id="hero"
        className="scroll-mt-20 min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-8 flex flex-col justify-center items-center gap-4"
      >
        <p className="text-red-300 text-lg md:text-xl text-center">{error}</p>
        <button
          type="button"
          onClick={() => setRetryCount((c) => c + 1)}
          className="px-6 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-500/30 transition-colors cursor-pointer"
        >
          Retry
        </button>
      </section>
    );
  }

  const allDummy = books.every((book) => book.dummy);
  if (allDummy) {
    return (
      <section
        id="hero"
        className="scroll-mt-20 min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-8 flex justify-center items-center"
      >
        <p className="text-cyan-300 text-lg md:text-xl text-center">
          No books found matching your search.
        </p>
      </section>
    );
  }

  return (
    <section
      id="hero"
      className="scroll-mt-20 min-h-screen pt-8 md:pt-12 bg-gradient-to-b from-gray-900 to-gray-800 p-4 sm:p-6 md:p-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {paginatedBooks.map((book) => {
            if (book.dummy) {
              return (
                <div
                  key={book.id}
                  className="group relative bg-gray-800/30 rounded-xl md:rounded-2xl backdrop-blur-xl border border-dashed border-gray-700/50 flex items-center justify-center h-64 md:h-96"
                >
                  <p className="text-gray-400 text-sm md:text-base">No Book</p>
                </div>
              );
            }
            return (
              <div
                key={book.id}
                className="group relative border-y-gray-800/30 rounded-xl md:rounded-2xl backdrop-blur-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300 hover:translate-y-1 md:hover:translate-y-2 shadow-lg hover:shadow-xl md:shadow-2xl hover:shadow-cyan-400/10"
              >
                {book.infoLink !== "#" && (
                  <a
                    href={book.infoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-10 cursor-pointer"
                    aria-label={`View ${book.title}`}
                  ></a>
                )}
                <div className="p-4 md:p-6">
                  <div className="relative aspect-[4/5] w-full rounded-xl md:rounded-2xl overflow-hidden bg-gradient-to-br from-cyan-400/10 to-blue-400/10">
                    <img
                      src={book.imageUrl || getPlaceholder(book.title)}
                      alt={book.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      style={{ imageRendering: "-webkit-optimize-contrast" }}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = getPlaceholder(book.title);
                      }}
                    />
                    {/* <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-transparent to-transparent">
                      <span className="text-xs md:text-sm font-medium text-cyan-300">
                        {book.printType}
                      </span>
                    </div> */}
                  </div>
                  <div className="mt-4 md:mt-6">
                    <h3 className="text-lg md:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                      {book.title}
                    </h3>
                    <p className="text-gray-400 mt-1 md:mt-2 text-sm md:text-base">
                      {book.authors}
                    </p>
                    <div className="flex items-center mt-2 md:mt-3">
                      <div className="flex text-amber-400" aria-hidden>
                        {[...Array(5)].map((_, i) => {
                          const Filled = i < Math.floor(book.rating) ? StarSolid : StarOutline;
                          return (
                            <Filled
                              key={i}
                              className="h-4 w-4 md:h-5 md:w-5"
                              aria-hidden
                            />
                          );
                        })}
                      </div>
                      <span className="ml-2 text-cyan-300 text-sm md:text-base">
                        {book.rating}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 md:gap-4 mt-2 md:mt-4 text-xs md:text-sm">
                      <div className="flex items-center space-x-1">
                        <span className="text-gray-400">Pages:</span>
                        <span className="text-cyan-300">{book.pageCount}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-gray-400">Format:</span>
                        <span className="text-purple-300">
                          {book.printType}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-gray-400">Ratings:</span>
                        <span className="text-blue-300">
                          {book.ratingsCount}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 md:mt-4 flex flex-wrap gap-1 md:gap-2">
                      {book.categories
                        .split(",")
                        .slice(0, 3)
                        .map((category, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 md:px-3 md:py-1 rounded-full bg-gray-700/50 text-xs text-cyan-300 backdrop-blur-sm"
                          >
                            {category.trim()}
                            {index === 2 &&
                              book.categories.split(",").length > 3 && (
                                <span className="ml-1 text-gray-400">
                                  +{book.categories.split(",").length - 3}
                                </span>
                              )}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-xl md:rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            );
          })}
        </div>
        <div className="mt-6 md:mt-8 flex flex-wrap justify-center items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 md:px-4 md:py-2 rounded-md md:rounded-lg bg-gray-900/80 border border-gray-700/50 text-cyan-300 text-xs md:text-sm hover:bg-gray-900/60 transition-colors disabled:opacity-50"
          >
            Previous
          </button>
          {generatePageNumber(totalPages).map((page) => (
            <button
              type="button"
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 md:px-4 md:py-2 rounded-md md:rounded-lg text-xs md:text-sm ${
                page === currentPage
                  ? "bg-cyan-400/30 text-cyan-300"
                  : "bg-gray-900/80 text-cyan-300 hover:bg-gray-900/60"
              }`}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            onClick={() =>
              setCurrentPage((p) => Math.min(totalPages, p + 1))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-1 md:px-4 md:py-2 rounded-md md:rounded-lg bg-gray-900/80 border border-gray-700/50 text-cyan-300 text-xs md:text-sm hover:bg-gray-900/60 transition-colors disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
};

export default Card;
