"use client";

import React from "react";
import { Restaurant } from "@/types/Restaurant/restaurant";

interface RestaurantDetailsModalProps {
  restaurant: Restaurant | null;
  onClose: () => void;
}

const RestaurantDetailsModal: React.FC<RestaurantDetailsModalProps> = ({
  restaurant,
  onClose,
}) => {
  if (!restaurant) return null;

  const formatDate = (dateStr?: string) =>
    dateStr ? new Date(dateStr).toLocaleString() : "—";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {restaurant.restaurantName}
            </h2>
            <p className="text-xs text-gray-500">{restaurant.outletType || "Restaurant"}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 px-4 sm:px-6 py-4">
          {/* Owner / contact */}
          <Section title="Owner & Contact">
            <Field label="Owner Name" value={restaurant.ownerName} />
            <Field label="Email" value={restaurant.email} />
            <Field label="Phone" value={restaurant.phone} />
            <Field label="WhatsApp" value={restaurant.whatsappNumber} />
            <Field label="Location" value={restaurant.location} />
          </Section>

          {/* Business docs */}
          <Section title="Business Details">
            <Field label="GSTIN" value={restaurant.gstin} />
            <Field label="PAN Number" value={restaurant.panNumber} />
            <Field label="FSSAI Number" value={restaurant.fssaiNumber} />
            <Field label="Bank Account Number" value={restaurant.bankAccountNumber} />
            <Field label="IFSC Code" value={restaurant.ifscCode} />
          </Section>

          {/* Working days & hours */}
          <Section title="Operating Hours">
            <Field
              label="Working Days"
              value={restaurant.workingDays?.join(", ") || "—"}
            />
            {restaurant.openingClosing?.slots?.map((slot, idx) => (
              <Field
                key={slot._id || idx}
                label="Slot"
                value={`${slot.open} - ${slot.close}`}
              />
            ))}
            <Field label="Currently Open" value={restaurant.isOpen ? "Yes" : "No"} />
          </Section>

          {/* Contract */}
          {restaurant.contract && (
            <Section title="Contract">
              <Field label="Signatory Name" value={restaurant.contract.signatory?.fullName} />
              <Field label="Designation" value={restaurant.contract.signatory?.designation} />
              <Field label="Place" value={restaurant.contract.signatory?.place} />
              <Field
                label="Accepted"
                value={restaurant.contract.accepted ? "Yes" : "No"}
              />
              <Field label="Accepted At" value={formatDate(restaurant.contract.acceptedAt)} />
              <Field label="Contract Version" value={restaurant.contract.contractVersion} />
              <Field
                label="Reviewed Sections"
                value={restaurant.contract.reviewedSections?.join(", ") || "—"}
              />
            </Section>
          )}

          {/* Status & timestamps */}
          <Section title="Status">
            <Field label="Status" value={restaurant.status} />
            <Field label="Onboarding Step" value={String(restaurant.onboardingStep ?? "—")} />
            <Field label="Created At" value={formatDate(restaurant.createdAt)} />
            <Field label="Updated At" value={formatDate(restaurant.updatedAt)} />
          </Section>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 flex justify-end border-t border-gray-200 bg-white px-4 sm:px-6 py-3">
          <button
            onClick={onClose}
            className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div>
    <h3 className="mb-2 text-sm font-semibold text-gray-700">{title}</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 rounded-lg bg-gray-50 p-3">
      {children}
    </div>
  </div>
);

const Field: React.FC<{ label: string; value?: string | null }> = ({ label, value }) => (
  <div className="flex justify-between sm:flex-col sm:justify-start">
    <span className="text-xs text-gray-500">{label}</span>
    <span className="text-sm text-gray-900 break-words">{value || "—"}</span>
  </div>
);

export default RestaurantDetailsModal;