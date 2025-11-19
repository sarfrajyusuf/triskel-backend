interface IFindPropertyRow {
  propertyId: string;
  status: string;
  isDeleted: boolean;
  isArchive: boolean;
  title: string;
}

interface IFindProperties {
  status: string;
  isDeleted: boolean;
}

interface IFindWishlistedProperties {
  userId: string;
}

interface IFilterPayload {
  searchBy?: string;
  types?: Array<string>;
  type?: Array<string>;
  bedrooms?: Array<string>;
  bathrooms?: Array<string>;
  minPrice?: any;
  maxPrice?: any;
  propertyId?: string;
}

interface IGetPropertiesRequest {
  limit: number;
  offset: number;
  searchBy?: string;
  types?: Array<string>;
  bedrooms?: Array<string>;
  bathrooms?: Array<string>;
  minPrice?: number;
  maxPrice?: number;
  features?: Array<string>;
}

interface IProperty {
  addedBy: string;
  userType: string;
  title: string;
  titleSlug: string;
  description: Text;
  type: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  googleMapUrl: string;
  lat: number;
  long: number;
  sellerName: string;
  sellerEmail: string;
  contactNumber: string;
  preferredContactMethod: string;
  visitingHours: string;
  status: string;
  propertyDetails: JSON;
  features: JSON;
  amenities: JSON;
}

interface IPropertyRequestPayload {
  title: string;
  description: Text;
  type: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  googleMapUrl: string;
  lat: number;
  long: number;
  sellerName: string;
  sellerEmail: string;
  contactNumber: string;
  preferredContactMethod: string;
  visitingHours: string;
  status: string;
  propertyDetails: JSON;
  features: JSON;
  amenities: JSON;
  media: Array<{
    type: string;
    url: string;
  }>;
  documents: Array<{
    type: string;
    url: string;
  }>;
  identificationDocuments: Array<{
    type: string;
    url: string;
  }>;
}

interface IPropertyUpdate {
  addedBy?: string;
  userType?: string;
  title?: string;
  titleSlug?: string;
  description?: Text;
  type?: string;
  price?: string;
  bedrooms?: number;
  bathrooms?: number;
  city?: string;
  state?: string;
  country?: string;
  googleMapUrl?: string;
  lat?: number;
  long?: number;
  sellerName?: string;
  sellerEmail?: string;
  contactNumber?: string;
  preferredContactMethod?: string;
  visitingHours?: string;
  status?: string;
  propertyDetails?: JSON;
  features?: JSON;
  isPublished?: boolean;
  isExclusive?: boolean;
  isDeleted?: boolean;
}

interface IMedia {
  propertyId: string;
  type: string;
  mediaType: string;
  url: string;
}

interface IFindWishlistedPropertyRow {
  propertyId: string;
  userId: string;
}

interface IWishlist {
  userId: string;
  propertyId: string;
}

interface IWishlistSearch {
  userId: string;
  propertyId: string;
}

interface IFindEnquiryRow {
  propertyId: string;
  userId: string;
  isDeleted: false;
}

interface IEnquiry {
  userId: string;
  propertyId: string;
  fullName: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
  description: Text;
}

interface IEnquiryRequestPayload {
  propertyId: string;
  fullName: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
  description: Text;
}

interface IPropertyFeaturePayload {
  type: string;
  isDeleted: false;
}

interface IFindEnquiry {
  userId: string;
  isDeleted: boolean;
}

interface IExclusiveRequestPayload {
  fullName: string;
  email: string;
  description: Text;
}

interface IFindExclusiveRequestRow {
  userId: string;
  isDeleted: boolean;
}

interface IExclusiveRequest {
  userId: string;
  fullName: string;
  email: string;
  description: Text;
}

interface IFindViewPropertyCount {
  propertyId: string;
  userId: string;
}

interface ISaveViewPropertyCount {
  propertyId: string;
  userId: string;
}

export {
  IFindPropertyRow,
  IProperty,
  IPropertyUpdate,
  IPropertyRequestPayload,
  IMedia,
  IFindProperties,
  IFindWishlistedPropertyRow,
  IWishlist,
  IWishlistSearch,
  IFindWishlistedProperties,
  IFindEnquiryRow,
  IEnquiry,
  IEnquiryRequestPayload,
  IFilterPayload,
  IGetPropertiesRequest,
  IPropertyFeaturePayload,
  IFindEnquiry,
  IExclusiveRequestPayload,
  IFindExclusiveRequestRow,
  IExclusiveRequest,
  IFindViewPropertyCount,
  ISaveViewPropertyCount,
};
