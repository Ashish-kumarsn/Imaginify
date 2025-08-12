/* eslint-disable no-unused-vars */

// ========== USER PARAMS ==========
export type CreateUserParams = {
  clerkId: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  photo: string;
};

export type UpdateUserParams = {
  firstName: string;
  lastName: string;
  username: string;
  photo: string;
};

// ========== IMAGE PARAMS ==========
export type AddImageParams = {
  image: {
    title: string;
    publicId: string;
    transformationType: string;
    width: number;
    height: number;
    config: any;
    secureURL: string;
    transformationURL: string;
    aspectRatio?: string;
    prompt?: string;
    color?: string;
  };
  userId: string;
  path: string;
};

export type UpdateImageParams = {
  image: AddImageParams['image'] & { _id: string };
  userId: string;
  path: string;
};

// ========== TRANSFORMATION CONFIG ==========
export type Transformations = {
  restore?: boolean;
  fillBackground?: boolean;
  remove?: {
    prompt: string;
    removeShadow?: boolean;
    multiple?: boolean;
  };
  recolor?: {
    prompt?: string;
    to: string;
    multiple?: boolean;
  };
  removeBackground?: boolean;
  promptImage?: {
    prompt: string;
  };
};

// ========== TRANSACTION PARAMS ==========
export type CheckoutTransactionParams = {
  plan: string;
  credits: number;
  amount: number;
  buyerId: string;
};

export type CreateTransactionParams = CheckoutTransactionParams & {
  stripeId: string;
  createdAt: Date;
};

// ========== TRANSFORMATION TYPES ==========
export type TransformationTypeKey =
  | 'restore'
  | 'fill'
  | 'remove'
  | 'recolor'
  | 'removeBackground'
  | 'prompt-image'; // ✅ Newly added transformation type

// ========== URL UTILS ==========
export type FormUrlQueryParams = {
  searchParams: string;
  key: string;
  value: string | number | null;
};

export type UrlQueryParams = {
  params: string;
  key: string;
  value: string | null;
};

export type RemoveUrlQueryParams = {
  searchParams: string;
  keysToRemove: string[];
};

// ========== ROUTE PARAMS ==========
export type SearchParamProps = {
  params: {
    id?: string;
    type: TransformationTypeKey;
  };
  searchParams: { [key: string]: string | string[] | undefined };
};

// ========== FORM COMPONENT ==========
export type TransformationFormProps = {
  action: 'Add' | 'Update';
  userId: string;
  type: TransformationTypeKey;
  creditBalance: number;
  data?: IImage | null;
  config?: Transformations | null;
};

// ========== PREVIEW COMPONENT ==========
export type TransformedImageProps = {
  image: any;
  type: string;
  title: string;
  transformationConfig: Transformations | null;
  isTransforming: boolean;
  hasDownload?: boolean;
  setIsTransforming?: React.Dispatch<React.SetStateAction<boolean>>;
};
