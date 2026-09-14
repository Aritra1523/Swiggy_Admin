"use client";

import { useState } from "react";
import Swal from "sweetalert2";

import usePendingDeliveryPartners from "@/customHooks/deliveryPartnerAction/usePendingDeliveryPartners";
import { useAdminStore } from "@/store/restaurant";
import { DeliveryPartner } from "@/types/DeliveryPartner/deliveryPartner";

function TableRowSkeleton() {
  return (
    <tr className="animate-pulse">
      <td className="px-6 py-4">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-gray-200" />
          <div className="ml-4">
            <div className="h-4 w-32 bg-gray-200 rounded" />
            <div className="mt-1 h-3 w-20 bg-gray-200 rounded" />
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-24 bg-gray-200 rounded" />
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-32 bg-gray-200 rounded" />
      </td>
      <td className="px-6 py-4">
        <div className="h-6 w-20 bg-gray-200 rounded-full" />
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-16 bg-gray-200 rounded" />
          <div className="h-8 w-16 bg-gray-200 rounded" />
        </div>
      </td>
    </tr>
  );
}

export default function PendingDeliveryPartnersPage() {
  const { partners, loading, error, refetch } = usePendingDeliveryPartners();
  const updateDeliveryPartnerStatus = useAdminStore(
    (s) => s.updateDeliveryPartnerStatus,
  );
  const actionLoadingIds = useAdminStore((s) => s.deliveryActionLoadingIds);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPartner, setSelectedPartner] =
    useState<DeliveryPartner | null>(null);

  const handleApprove = async (id: string) => {
    try {
      await updateDeliveryPartnerStatus(id, "approved");

      await Swal.fire({
        icon: "success",
        title: "Delivery Partner Approved",
        text: "The delivery partner can now log in and start delivering.",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Approval Failed",
        text: error.response?.data?.message || "Failed to approve delivery partner",
      });
    }
  };

  const handleReject = async (id: string) => {
    const result = await Swal.fire({
      title: "Reject Delivery Partner?",
      input: "textarea",
      inputLabel: "Reason",
      inputPlaceholder: "Enter rejection reason...",
      showCancelButton: true,
      confirmButtonText: "Reject",
      confirmButtonColor: "#ef4444",
      cancelButtonText: "Cancel",
      inputValidator: (value) => {
        if (!value?.trim()) {
          return "Please enter a rejection reason";
        }
        return undefined;
      },
    });

    if (!result.isConfirmed) return;

    try {
      await updateDeliveryPartnerStatus(id, "rejected", result.value.trim());

      await Swal.fire({
        icon: "success",
        title: "Delivery Partner Rejected",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Rejection Failed",
        text: error.response?.data?.message || "Failed to reject delivery partner",
      });
    }
  };

  const filteredPartners = partners.filter(
    (p) =>
      p.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <div className="h-8 w-64 bg-gray-200 rounded animate-pulse" />
            <div className="mt-1 h-4 w-80 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="overflow-hidden rounded-lg bg-white shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <tbody className="divide-y divide-gray-200 bg-white">
                {[1, 2, 3, 4].map((i) => (
                  <TableRowSkeleton key={i} />
                ))}
              </tbody>
            </table>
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
              Pending Delivery Partner Applications
            </h1>
            <p className="text-sm text-gray-600">
              Review and approve delivery partner applications
            </p>
          </div>

          <div className="rounded-lg bg-white px-4 py-2 shadow-sm">
            <p className="text-xs text-gray-500">Total pending</p>
            <p className="text-xl font-bold text-yellow-600">{partners.length}</p>
          </div>
        </div>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by name, email, or vehicle number"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-sm rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
        </div>

        {filteredPartners.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-12">
            <h3 className="text-lg font-medium text-gray-900">
              No pending applications
            </h3>
            <p className="text-gray-500">
              All delivery partner applications have been reviewed.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Partner
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Vehicle
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {filteredPartners.map((partner) => {
                    const isActing = !!actionLoadingIds[partner._id];

                    return (
                      <tr key={partner._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                              <span className="font-medium">
                                {partner.fullName?.charAt(0) || "D"}
                              </span>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {partner.fullName}
                              </div>
                              <div className="text-xs text-gray-500">
                                Step {partner.onboardingStep}/3
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {partner.vehicleType}
                          </div>
                          <div className="text-xs text-gray-500">
                            {partner.vehicleNumber}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{partner.email}</div>
                          <div className="text-xs text-gray-500">{partner.phone}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
                            Pending
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleApprove(partner._id)}
                              disabled={isActing}
                              className="rounded bg-green-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-green-600 disabled:opacity-50"
                            >
                              {isActing ? "..." : "Approve"}
                            </button>
                            <button
                              onClick={() => handleReject(partner._id)}
                              disabled={isActing}
                              className="rounded bg-red-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-red-600 disabled:opacity-50"
                            >
                              Reject
                            </button>
                            <button
                              onClick={() => setSelectedPartner(partner)}
                              className="rounded bg-blue-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-blue-600"
                            >
                              View
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {selectedPartner && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedPartner(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {selectedPartner.fullName}
            </h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Email</dt>
                <dd className="text-gray-900">{selectedPartner.email}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Phone</dt>
                <dd className="text-gray-900">{selectedPartner.phone}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Vehicle</dt>
                <dd className="text-gray-900">
                  {selectedPartner.vehicleType} - {selectedPartner.vehicleNumber}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">License Number</dt>
                <dd className="text-gray-900">
                  {selectedPartner.licenseNumber || "—"}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Onboarding Step</dt>
                <dd className="text-gray-900">
                  {selectedPartner.onboardingStep}/3
                </dd>
              </div>
            </dl>

            {selectedPartner.documents && (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {selectedPartner.documents.licensePhoto && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selectedPartner.documents.licensePhoto}
                    alt="License"
                    className="h-20 w-full rounded object-cover"
                  />
                )}
                {selectedPartner.documents.idProof && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selectedPartner.documents.idProof}
                    alt="ID Proof"
                    className="h-20 w-full rounded object-cover"
                  />
                )}
                {selectedPartner.documents.vehicleRC && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selectedPartner.documents.vehicleRC}
                    alt="Vehicle RC"
                    className="h-20 w-full rounded object-cover"
                  />
                )}
              </div>
            )}

            <button
              onClick={() => setSelectedPartner(null)}
              className="mt-6 w-full rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}