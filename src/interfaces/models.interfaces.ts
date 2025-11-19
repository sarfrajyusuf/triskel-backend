import { Model } from "../helpers/sqlize.helper";

export interface Users extends Model {
  id: number;
  userId: string;
  fullName: string;
  email: string;
  password: string;
  profilePic: string;
  countryCode: string;
  phoneNumber: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  accountType: string;
  status: string;
  isDeleted: boolean;
  viewExclusiveProperty: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Otp extends Model {
  id: number;
  userId: string;
  otp: string;
  email: string;
  phoneNumber: string;
  method: string;
  service: string;
  status: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Properties extends Model {
  id: number;
  propertyId: string;
  addedBy: string;
  userType: string;
  title: string;
  titleSlug: string;
  description: Text;
  type: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  city: string;
  state: string;
  country: string;
  addressLine1: string;
  addressLine2: string;
  lat: number;
  long: number;
  googleMapUrl: string;
  sellerName: string;
  sellerEmail: string;
  contactNumber: string;
  preferredContactMethod: string;
  visitingHours: string;
  status: string;
  isExclusive: boolean;
  isArchive: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export interface Media extends Model {
  id: number;
  mediaId: string;
  propertyId: string;
  type: string;
  mediaType: string;
  url: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Wishlisted extends Model {
  id: number;
  userId: string;
  propertyId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Enquiry extends Model {
  id: number;
  userId: string;
  propertyId: string;
  fullName: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
  description: Text;
  status: string;
  assignedTo: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ExclusiveRequests extends Model {
  id: number;
  userId: string;
  fullName: string;
  email: string;
  description: Text;
  status: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PropertyAttributes extends Model {
  id: number;
  propertyId: string;
  attributeId: string;
  name: string;
  value: string;
  iconUrl: string;
  type: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PropertyAttributesMaster extends Model {
  id: number;
  adminId: string;
  name: string;
  iconUrl: string;
  type: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AdminContact extends Model {
  id: number;
  adminId: string;
  twitterUrl: string;
  instagramUrl: string;
  linkedInUrl: string;
  countryCode: string;
  supportPhoneNumber: string;
  supportEmail: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PropertyViews extends Model {
  id: number;
  propertyId: string;
  userId: string;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Listing extends Model {
  id: number;
  title: string;
  description: string;
  price: number;
  images: string[];
  isSold: boolean;
  user: any;
  category: any;
  userId: any;
  // categoryId:any;
  createdAt: Date;
  updatedAt: Date;
}
