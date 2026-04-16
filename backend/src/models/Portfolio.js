import mongoose from 'mongoose'

const linkSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    label: { type: String, default: '' },
    url: { type: String, default: '' },
  },
  { _id: false },
)

const quickFactSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    label: { type: String, default: '' },
    value: { type: String, default: '' },
  },
  { _id: false },
)

const itemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    meta: { type: String, default: '' },
    description: { type: String, default: '' },
    bullets: [{ type: String }],
    tags: [{ type: String }],
    links: [linkSchema],
  },
  { _id: false },
)

const sectionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    label: { type: String, default: '' },
    intro: { type: String, default: '' },
    items: [itemSchema],
  },
  { _id: false },
)

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: '' },
    role: { type: String, default: '' },
    location: { type: String, default: '' },
    availability: { type: String, default: '' },
    summary: { type: String, default: '' },
    links: [linkSchema],
    quickFacts: [quickFactSchema],
  },
  { _id: false },
)

const footerSchema = new mongoose.Schema(
  {
    title: { type: String, default: '' },
    text: { type: String, default: '' },
  },
  { _id: false },
)

const portfolioSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: 'main',
    },
    profile: { type: profileSchema, required: true },
    sections: { type: [sectionSchema], default: [] },
    footer: { type: footerSchema, required: true },
  },
  {
    timestamps: true,
  },
)

export const Portfolio = mongoose.models.Portfolio || mongoose.model('Portfolio', portfolioSchema)
