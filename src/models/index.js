// @ts-check
import { initSchema } from '@aws-amplify/datastore';
import { schema } from './schema';



const { PostComment, Post, ProductReview, Product, User, FavoritePersonJSON, SaleLabelJSON, NewLabelJSON, RetingsJSON, FullName } = initSchema(schema);

export {
  PostComment,
  Post,
  ProductReview,
  Product,
  User,
  FavoritePersonJSON,
  SaleLabelJSON,
  NewLabelJSON,
  RetingsJSON,
  FullName
};