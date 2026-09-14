"use client";

import { useState } from "react";

import useApprovedDeliveryPartners from "@/customHooks/deliveryPartnerAction/useApprovedDeliveryPartners";

export default function ApprovedDeliveryPartnersPage() {
  const { partners, loading, error, refetch } = useApprovedDeliveryPartners();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPartners = partners.filter(
    (p) =>
      p.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-7xl">
          <div className="h-8 w-64 bg-gray-200 rounded animate-pulse mb-6" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-32 rounded-lg bg-white shadow-sm animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-500">{error}</p>
          <button
            onClick={refetch}
            className="mt-4 rounded-lg bg-orange-500 px-5 py-2 text-white transition-colors hover:bg-orange-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Approved Delivery Partners
            </h1>
            <p className="text-sm text-gray-600">
              Active delivery partners on the platform
            </p>
          </div>

          <div className="rounded-lg bg-white px-4 py-2 shadow-sm">
            <p className="text-xs text-gray-500">Total approved</p>
            <p className="text-xl font-bold text-green-600">{partners.length}</p>
          </div>
        </div>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by name or email"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-sm rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
        </div>

        {filteredPartners.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-12">
            <h3 className="text-lg font-medium text-gray-900">
              No approved delivery partners yet
            </h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPartners.map((partner) => (
              <div
                key={partner._id}
                className="rounded-lg bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600 font-medium">
                    {partner.fullName?.charAt(0) || "D"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {partner.fullName}
                    </p>
                    <p className="text-xs text-gray-500">{partner.email}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                  <span>
                    {partner.vehicleType} · {partner.vehicleNumber}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold ${
                      partner.isOnline
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        partner.isOnline ? "bg-green-500" : "bg-gray-400"
                      }`}
                    />
                    {partner.isOnline ? "Online" : "Offline"}
                  </span>
                </div>

                <p className="text-xs text-gray-400">{partner.phone}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}