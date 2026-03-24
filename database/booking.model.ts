import mongoose, { Schema, Document, Model } from 'mongoose';
import Event from './event.model';

/**
 * Interface for Booking document with Mongoose typing
 */
interface IBooking extends Document {
  eventId: mongoose.Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Validate email format using standard regex pattern
 */
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event ID is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      validate: {
        validator: (email: string) => validateEmail(email),
        message: 'Invalid email format',
      },
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Pre-save hook: Verify that the referenced eventId corresponds to an existing Event.
 * Throws an error if the event does not exist in the database.
 */
bookingSchema.pre<IBooking>('save', async function () {
  // Skip validation if eventId hasn't changed
  if (!this.isModified('eventId')) {
    return;
  }

  const eventExists = await Event.findById(this.eventId);
  if (!eventExists) {
    throw new Error(`Event with ID ${this.eventId} does not exist`);
  }
});

// Create index on eventId for faster queries when filtering bookings by event
bookingSchema.index({ eventId: 1 });

const Booking: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>('Booking', bookingSchema);

export default Booking;
export type { IBooking };
