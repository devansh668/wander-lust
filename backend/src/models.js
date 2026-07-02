/**
 * models.js - Mongoose schemas & models
 *
 * Mirrors src/lib/models.ts from the Next.js frontend.
 */

const mongoose = require('mongoose');

// ─── Destination ──────────────────────────────────────────────────────────────

const DestinationSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  location:    { type: String, required: true },
  rating:      { type: Number, required: true, min: 0, max: 5 },
  image:       { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true },
  featured:    { type: Boolean, default: false },
});

// ─── Enquiry ──────────────────────────────────────────────────────────────────

const EnquirySchema = new mongoose.Schema({
  name:        { type: String, required: true },
  email:       { type: String, required: true },
  phone:       { type: String, required: true },
  destination: { type: String, required: true },
  message:     { type: String, required: true },
  createdAt:   { type: Date, default: Date.now },
});

// ─── Package ──────────────────────────────────────────────────────────────────

const PackageSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  duration: { type: String, required: true },
  price:    { type: Number, required: true },
  image:    { type: String, required: true },
  rating:   { type: Number, required: true, min: 0, max: 5 },
});

// ─── SiteContent ──────────────────────────────────────────────────────────────

const SiteContentSchema = new mongoose.Schema({
  section: { type: String, required: true, unique: true }, // e.g. "hero", "about"
  data:    { type: mongoose.Schema.Types.Mixed, required: true }, // arbitrary JSON data
});

// Prevent model re-registration on hot reloads
const Destination =
  mongoose.models.Destination || mongoose.model('Destination', DestinationSchema);

const Enquiry =
  mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);

const PackageModel =
  mongoose.models.Package || mongoose.model('Package', PackageSchema);

const SiteContent =
  mongoose.models.SiteContent || mongoose.model('SiteContent', SiteContentSchema);

module.exports = { Destination, Enquiry, Package: PackageModel, SiteContent };
