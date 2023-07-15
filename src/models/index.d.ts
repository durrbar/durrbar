import { ModelInit, MutableModel, __modelMeta__, ManagedIdentifier } from "@aws-amplify/datastore";
// @ts-ignore
import { LazyLoading, LazyLoadingDisabled, AsyncItem, AsyncCollection } from "@aws-amplify/datastore";



type EagerFavoritePersonJSON = {
  readonly name?: string | null;
  readonly avatarUrl?: string | null;
}

type LazyFavoritePersonJSON = {
  readonly name?: string | null;
  readonly avatarUrl?: string | null;
}

export declare type FavoritePersonJSON = LazyLoading extends LazyLoadingDisabled ? EagerFavoritePersonJSON : LazyFavoritePersonJSON

export declare const FavoritePersonJSON: (new (init: ModelInit<FavoritePersonJSON>) => FavoritePersonJSON)

type EagerSaleLabelJSON = {
  readonly enabled?: boolean | null;
  readonly content?: string | null;
}

type LazySaleLabelJSON = {
  readonly enabled?: boolean | null;
  readonly content?: string | null;
}

export declare type SaleLabelJSON = LazyLoading extends LazyLoadingDisabled ? EagerSaleLabelJSON : LazySaleLabelJSON

export declare const SaleLabelJSON: (new (init: ModelInit<SaleLabelJSON>) => SaleLabelJSON)

type EagerNewLabelJSON = {
  readonly enabled?: boolean | null;
  readonly content?: string | null;
}

type LazyNewLabelJSON = {
  readonly enabled?: boolean | null;
  readonly content?: string | null;
}

export declare type NewLabelJSON = LazyLoading extends LazyLoadingDisabled ? EagerNewLabelJSON : LazyNewLabelJSON

export declare const NewLabelJSON: (new (init: ModelInit<NewLabelJSON>) => NewLabelJSON)

type EagerRetingsJSON = {
  readonly name?: string | null;
  readonly starCount?: string | null;
  readonly reviewCount?: string | null;
}

type LazyRetingsJSON = {
  readonly name?: string | null;
  readonly starCount?: string | null;
  readonly reviewCount?: string | null;
}

export declare type RetingsJSON = LazyLoading extends LazyLoadingDisabled ? EagerRetingsJSON : LazyRetingsJSON

export declare const RetingsJSON: (new (init: ModelInit<RetingsJSON>) => RetingsJSON)

type EagerFullName = {
  readonly given_name?: string | null;
  readonly family_name?: string | null;
}

type LazyFullName = {
  readonly given_name?: string | null;
  readonly family_name?: string | null;
}

export declare type FullName = LazyLoading extends LazyLoadingDisabled ? EagerFullName : LazyFullName

export declare const FullName: (new (init: ModelInit<FullName>) => FullName)

type EagerPostComment = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<PostComment, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly name?: string | null;
  readonly message?: string | null;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

type LazyPostComment = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<PostComment, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly name?: string | null;
  readonly message?: string | null;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

export declare type PostComment = LazyLoading extends LazyLoadingDisabled ? EagerPostComment : LazyPostComment

export declare const PostComment: (new (init: ModelInit<PostComment>) => PostComment) & {
  copyOf(source: PostComment, mutator: (draft: MutableModel<PostComment>) => MutableModel<PostComment> | void): PostComment;
}

type EagerPost = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<Post, 'id'>;
    readOnlyFields: 'updatedAt';
  };
  readonly id: string;
  readonly title?: string | null;
  readonly tags: (string | null)[];
  readonly publish?: string | null;
  readonly content?: string | null;
  readonly coverUrl?: string | null;
  readonly metaTitle?: string | null;
  readonly totalViews?: number | null;
  readonly totalShares?: number | null;
  readonly description?: string | null;
  readonly totalComments?: number | null;
  readonly totalFavorites?: number | null;
  readonly metaKeywords?: (string | null)[] | null;
  readonly metaDescription?: string | null;
  readonly createdAt?: number | null;
  readonly favoritePerson?: FavoritePersonJSON | null;
  readonly updatedAt?: string | null;
}

type LazyPost = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<Post, 'id'>;
    readOnlyFields: 'updatedAt';
  };
  readonly id: string;
  readonly title?: string | null;
  readonly tags: (string | null)[];
  readonly publish?: string | null;
  readonly content?: string | null;
  readonly coverUrl?: string | null;
  readonly metaTitle?: string | null;
  readonly totalViews?: number | null;
  readonly totalShares?: number | null;
  readonly description?: string | null;
  readonly totalComments?: number | null;
  readonly totalFavorites?: number | null;
  readonly metaKeywords?: (string | null)[] | null;
  readonly metaDescription?: string | null;
  readonly createdAt?: number | null;
  readonly favoritePerson?: FavoritePersonJSON | null;
  readonly updatedAt?: string | null;
}

export declare type Post = LazyLoading extends LazyLoadingDisabled ? EagerPost : LazyPost

export declare const Post: (new (init: ModelInit<Post>) => Post) & {
  copyOf(source: Post, mutator: (draft: MutableModel<Post>) => MutableModel<Post> | void): Post;
}

type EagerProductReview = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<ProductReview, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly rating?: number | null;
  readonly comment?: string | null;
  readonly helpful?: number | null;
  readonly isPurchased?: boolean | null;
  readonly attachments?: (string | null)[] | null;
  readonly postedAt?: number | null;
  readonly productID: string;
  readonly ReviewUser?: User | null;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
  readonly productReviewReviewUserId?: string | null;
}

type LazyProductReview = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<ProductReview, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly rating?: number | null;
  readonly comment?: string | null;
  readonly helpful?: number | null;
  readonly isPurchased?: boolean | null;
  readonly attachments?: (string | null)[] | null;
  readonly postedAt?: number | null;
  readonly productID: string;
  readonly ReviewUser: AsyncItem<User | undefined>;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
  readonly productReviewReviewUserId?: string | null;
}

export declare type ProductReview = LazyLoading extends LazyLoadingDisabled ? EagerProductReview : LazyProductReview

export declare const ProductReview: (new (init: ModelInit<ProductReview>) => ProductReview) & {
  copyOf(source: ProductReview, mutator: (draft: MutableModel<ProductReview>) => MutableModel<ProductReview> | void): ProductReview;
}

type EagerProduct = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<Product, 'id'>;
    readOnlyFields: 'updatedAt';
  };
  readonly id: string;
  readonly sku?: string | null;
  readonly name?: string | null;
  readonly code?: string | null;
  readonly price?: string | null;
  readonly taxes?: string | null;
  readonly tags?: (string | null)[] | null;
  readonly gender?: string | null;
  readonly sizes?: (string | null)[] | null;
  readonly publish?: string | null;
  readonly coverUrl?: string | null;
  readonly images: (string | null)[];
  readonly colors: string[];
  readonly quantity?: number | null;
  readonly category?: string | null;
  readonly available?: number | null;
  readonly totalSold?: number | null;
  readonly description?: string | null;
  readonly totalRatings?: number | null;
  readonly totalReviews?: number | null;
  readonly inventoryType?: string | null;
  readonly subDescription?: string | null;
  readonly priceSale?: number | null;
  readonly createdAt?: number | null;
  readonly ratings?: (RetingsJSON | null)[] | null;
  readonly saleLabel?: SaleLabelJSON | null;
  readonly newLabel?: NewLabelJSON | null;
  readonly ProductReviews?: (ProductReview | null)[] | null;
  readonly updatedAt?: string | null;
}

type LazyProduct = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<Product, 'id'>;
    readOnlyFields: 'updatedAt';
  };
  readonly id: string;
  readonly sku?: string | null;
  readonly name?: string | null;
  readonly code?: string | null;
  readonly price?: string | null;
  readonly taxes?: string | null;
  readonly tags?: (string | null)[] | null;
  readonly gender?: string | null;
  readonly sizes?: (string | null)[] | null;
  readonly publish?: string | null;
  readonly coverUrl?: string | null;
  readonly images: (string | null)[];
  readonly colors: string[];
  readonly quantity?: number | null;
  readonly category?: string | null;
  readonly available?: number | null;
  readonly totalSold?: number | null;
  readonly description?: string | null;
  readonly totalRatings?: number | null;
  readonly totalReviews?: number | null;
  readonly inventoryType?: string | null;
  readonly subDescription?: string | null;
  readonly priceSale?: number | null;
  readonly createdAt?: number | null;
  readonly ratings?: (RetingsJSON | null)[] | null;
  readonly saleLabel?: SaleLabelJSON | null;
  readonly newLabel?: NewLabelJSON | null;
  readonly ProductReviews: AsyncCollection<ProductReview>;
  readonly updatedAt?: string | null;
}

export declare type Product = LazyLoading extends LazyLoadingDisabled ? EagerProduct : LazyProduct

export declare const Product: (new (init: ModelInit<Product>) => Product) & {
  copyOf(source: Product, mutator: (draft: MutableModel<Product>) => MutableModel<Product> | void): Product;
}

type EagerUser = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<User, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly name?: FullName | null;
  readonly city?: string | null;
  readonly role?: string | null;
  readonly email?: string | null;
  readonly state?: string | null;
  readonly status?: string | null;
  readonly address?: string | null;
  readonly country?: string | null;
  readonly zipCode?: string | null;
  readonly company?: string | null;
  readonly avatarUrl?: string | null;
  readonly phoneNumber?: string | null;
  readonly isVerified?: string | null;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

type LazyUser = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<User, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly name?: FullName | null;
  readonly city?: string | null;
  readonly role?: string | null;
  readonly email?: string | null;
  readonly state?: string | null;
  readonly status?: string | null;
  readonly address?: string | null;
  readonly country?: string | null;
  readonly zipCode?: string | null;
  readonly company?: string | null;
  readonly avatarUrl?: string | null;
  readonly phoneNumber?: string | null;
  readonly isVerified?: string | null;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

export declare type User = LazyLoading extends LazyLoadingDisabled ? EagerUser : LazyUser

export declare const User: (new (init: ModelInit<User>) => User) & {
  copyOf(source: User, mutator: (draft: MutableModel<User>) => MutableModel<User> | void): User;
}