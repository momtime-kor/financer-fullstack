import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IService extends Document {
  name: string;
  description: string;
  eligibility: {
    gender?: ('남성' | '여성')[];
    ageGroup?: string[];
    incomeLevel?: string[];
    marriageStatus?: string[];
    hasChildren?: boolean;
    occupation?: string[];
    region?: string[];
  };
  applicationDeadline?: Date | string;
  applicationLink: string;
  benefits: string[];
  category: '주거' | '금융' | '교육' | '취업' | '의료' | '육아' | '복지' | '창업';
  department: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  eligibility: {
    gender: [{ type: String, enum: ['남성', '여성'] }],
    ageGroup: [String],
    incomeLevel: [String],
    marriageStatus: [String],
    hasChildren: Boolean,
    occupation: [String],
    region: [String],
  },
  applicationDeadline: { type: Schema.Types.Mixed },
  applicationLink: { type: String, required: true },
  benefits: [{ type: String, required: true }],
  category: {
    type: String,
    required: true,
    enum: ['주거', '금융', '교육', '취업', '의료', '육아', '복지', '창업']
  },
  department: { type: String, required: true },
  isActive: { type: Boolean, default: true },
}, {
  timestamps: true
});

const Service: Model<IService> = mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);

export default Service;