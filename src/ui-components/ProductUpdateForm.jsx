/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

/* eslint-disable */
import * as React from "react";
import {
  Badge,
  Button,
  Divider,
  Flex,
  Grid,
  Icon,
  ScrollView,
  Text,
  TextField,
  useTheme,
} from "@aws-amplify/ui-react";
import { getOverrideProps } from "@aws-amplify/ui-react/internal";
import { Product } from "../models";
import { fetchByPath, validateField } from "./utils";
import { DataStore } from "aws-amplify";
function ArrayField({
  items = [],
  onChange,
  label,
  inputFieldRef,
  children,
  hasError,
  setFieldValue,
  currentFieldValue,
  defaultFieldValue,
  lengthLimit,
  getBadgeText,
  errorMessage,
}) {
  const labelElement = <Text>{label}</Text>;
  const {
    tokens: {
      components: {
        fieldmessages: { error: errorStyles },
      },
    },
  } = useTheme();
  const [selectedBadgeIndex, setSelectedBadgeIndex] = React.useState();
  const [isEditing, setIsEditing] = React.useState();
  React.useEffect(() => {
    if (isEditing) {
      inputFieldRef?.current?.focus();
    }
  }, [isEditing]);
  const removeItem = async (removeIndex) => {
    const newItems = items.filter((value, index) => index !== removeIndex);
    await onChange(newItems);
    setSelectedBadgeIndex(undefined);
  };
  const addItem = async () => {
    if (
      currentFieldValue !== undefined &&
      currentFieldValue !== null &&
      currentFieldValue !== "" &&
      !hasError
    ) {
      const newItems = [...items];
      if (selectedBadgeIndex !== undefined) {
        newItems[selectedBadgeIndex] = currentFieldValue;
        setSelectedBadgeIndex(undefined);
      } else {
        newItems.push(currentFieldValue);
      }
      await onChange(newItems);
      setIsEditing(false);
    }
  };
  const arraySection = (
    <React.Fragment>
      {!!items?.length && (
        <ScrollView height="inherit" width="inherit" maxHeight={"7rem"}>
          {items.map((value, index) => {
            return (
              <Badge
                key={index}
                style={{
                  cursor: "pointer",
                  alignItems: "center",
                  marginRight: 3,
                  marginTop: 3,
                  backgroundColor:
                    index === selectedBadgeIndex ? "#B8CEF9" : "",
                }}
                onClick={() => {
                  setSelectedBadgeIndex(index);
                  setFieldValue(items[index]);
                  setIsEditing(true);
                }}
              >
                {getBadgeText ? getBadgeText(value) : value.toString()}
                <Icon
                  style={{
                    cursor: "pointer",
                    paddingLeft: 3,
                    width: 20,
                    height: 20,
                  }}
                  viewBox={{ width: 20, height: 20 }}
                  paths={[
                    {
                      d: "M10 10l5.09-5.09L10 10l5.09 5.09L10 10zm0 0L4.91 4.91 10 10l-5.09 5.09L10 10z",
                      stroke: "black",
                    },
                  ]}
                  ariaLabel="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    removeItem(index);
                  }}
                />
              </Badge>
            );
          })}
        </ScrollView>
      )}
      <Divider orientation="horizontal" marginTop={5} />
    </React.Fragment>
  );
  if (lengthLimit !== undefined && items.length >= lengthLimit && !isEditing) {
    return (
      <React.Fragment>
        {labelElement}
        {arraySection}
      </React.Fragment>
    );
  }
  return (
    <React.Fragment>
      {labelElement}
      {isEditing && children}
      {!isEditing ? (
        <>
          <Button
            onClick={() => {
              setIsEditing(true);
            }}
          >
            Add item
          </Button>
          {errorMessage && hasError && (
            <Text color={errorStyles.color} fontSize={errorStyles.fontSize}>
              {errorMessage}
            </Text>
          )}
        </>
      ) : (
        <Flex justifyContent="flex-end">
          {(currentFieldValue || isEditing) && (
            <Button
              children="Cancel"
              type="button"
              size="small"
              onClick={() => {
                setFieldValue(defaultFieldValue);
                setIsEditing(false);
                setSelectedBadgeIndex(undefined);
              }}
            ></Button>
          )}
          <Button
            size="small"
            variation="link"
            isDisabled={hasError}
            onClick={addItem}
          >
            {selectedBadgeIndex !== undefined ? "Save" : "Add"}
          </Button>
        </Flex>
      )}
      {arraySection}
    </React.Fragment>
  );
}
export default function ProductUpdateForm(props) {
  const {
    id: idProp,
    product: productModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    sku: "",
    name: "",
    code: "",
    price: "",
    taxes: "",
    tags: [],
    gender: "",
    sizes: [],
    publish: "",
    coverUrl: "",
    images: [],
    colors: [],
    quantity: "",
    category: "",
    available: "",
    totalSold: "",
    description: "",
    totalRatings: "",
    totalReviews: "",
    inventoryType: "",
    subDescription: "",
    priceSale: "",
    createdAt: "",
  };
  const [sku, setSku] = React.useState(initialValues.sku);
  const [name, setName] = React.useState(initialValues.name);
  const [code, setCode] = React.useState(initialValues.code);
  const [price, setPrice] = React.useState(initialValues.price);
  const [taxes, setTaxes] = React.useState(initialValues.taxes);
  const [tags, setTags] = React.useState(initialValues.tags);
  const [gender, setGender] = React.useState(initialValues.gender);
  const [sizes, setSizes] = React.useState(initialValues.sizes);
  const [publish, setPublish] = React.useState(initialValues.publish);
  const [coverUrl, setCoverUrl] = React.useState(initialValues.coverUrl);
  const [images, setImages] = React.useState(initialValues.images);
  const [colors, setColors] = React.useState(initialValues.colors);
  const [quantity, setQuantity] = React.useState(initialValues.quantity);
  const [category, setCategory] = React.useState(initialValues.category);
  const [available, setAvailable] = React.useState(initialValues.available);
  const [totalSold, setTotalSold] = React.useState(initialValues.totalSold);
  const [description, setDescription] = React.useState(
    initialValues.description
  );
  const [totalRatings, setTotalRatings] = React.useState(
    initialValues.totalRatings
  );
  const [totalReviews, setTotalReviews] = React.useState(
    initialValues.totalReviews
  );
  const [inventoryType, setInventoryType] = React.useState(
    initialValues.inventoryType
  );
  const [subDescription, setSubDescription] = React.useState(
    initialValues.subDescription
  );
  const [priceSale, setPriceSale] = React.useState(initialValues.priceSale);
  const [createdAt, setCreatedAt] = React.useState(initialValues.createdAt);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = productRecord
      ? { ...initialValues, ...productRecord }
      : initialValues;
    setSku(cleanValues.sku);
    setName(cleanValues.name);
    setCode(cleanValues.code);
    setPrice(cleanValues.price);
    setTaxes(cleanValues.taxes);
    setTags(cleanValues.tags ?? []);
    setCurrentTagsValue("");
    setGender(cleanValues.gender);
    setSizes(cleanValues.sizes ?? []);
    setCurrentSizesValue("");
    setPublish(cleanValues.publish);
    setCoverUrl(cleanValues.coverUrl);
    setImages(cleanValues.images ?? []);
    setCurrentImagesValue("");
    setColors(cleanValues.colors ?? []);
    setCurrentColorsValue("");
    setQuantity(cleanValues.quantity);
    setCategory(cleanValues.category);
    setAvailable(cleanValues.available);
    setTotalSold(cleanValues.totalSold);
    setDescription(cleanValues.description);
    setTotalRatings(cleanValues.totalRatings);
    setTotalReviews(cleanValues.totalReviews);
    setInventoryType(cleanValues.inventoryType);
    setSubDescription(cleanValues.subDescription);
    setPriceSale(cleanValues.priceSale);
    setCreatedAt(cleanValues.createdAt);
    setErrors({});
  };
  const [productRecord, setProductRecord] = React.useState(productModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? await DataStore.query(Product, idProp)
        : productModelProp;
      setProductRecord(record);
    };
    queryData();
  }, [idProp, productModelProp]);
  React.useEffect(resetStateValues, [productRecord]);
  const [currentTagsValue, setCurrentTagsValue] = React.useState("");
  const tagsRef = React.createRef();
  const [currentSizesValue, setCurrentSizesValue] = React.useState("");
  const sizesRef = React.createRef();
  const [currentImagesValue, setCurrentImagesValue] = React.useState("");
  const imagesRef = React.createRef();
  const [currentColorsValue, setCurrentColorsValue] = React.useState("");
  const colorsRef = React.createRef();
  const validations = {
    sku: [],
    name: [],
    code: [],
    price: [],
    taxes: [],
    tags: [],
    gender: [],
    sizes: [],
    publish: [],
    coverUrl: [],
    images: [],
    colors: [{ type: "Required" }],
    quantity: [],
    category: [],
    available: [],
    totalSold: [],
    description: [],
    totalRatings: [],
    totalReviews: [],
    inventoryType: [],
    subDescription: [],
    priceSale: [],
    createdAt: [],
  };
  const runValidationTasks = async (
    fieldName,
    currentValue,
    getDisplayValue
  ) => {
    const value =
      currentValue && getDisplayValue
        ? getDisplayValue(currentValue)
        : currentValue;
    let validationResponse = validateField(value, validations[fieldName]);
    const customValidator = fetchByPath(onValidate, fieldName);
    if (customValidator) {
      validationResponse = await customValidator(value, validationResponse);
    }
    setErrors((errors) => ({ ...errors, [fieldName]: validationResponse }));
    return validationResponse;
  };
  const convertTimeStampToDate = (ts) => {
    if (Math.abs(Date.now() - ts) < Math.abs(Date.now() - ts * 1000)) {
      return new Date(ts);
    }
    return new Date(ts * 1000);
  };
  const convertToLocal = (date) => {
    const df = new Intl.DateTimeFormat("default", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      calendar: "iso8601",
      numberingSystem: "latn",
      hourCycle: "h23",
    });
    const parts = df.formatToParts(date).reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
    return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
  };
  return (
    <Grid
      as="form"
      rowGap="15px"
      columnGap="15px"
      padding="20px"
      onSubmit={async (event) => {
        event.preventDefault();
        let modelFields = {
          sku,
          name,
          code,
          price,
          taxes,
          tags,
          gender,
          sizes,
          publish,
          coverUrl,
          images,
          colors,
          quantity,
          category,
          available,
          totalSold,
          description,
          totalRatings,
          totalReviews,
          inventoryType,
          subDescription,
          priceSale,
          createdAt,
        };
        const validationResponses = await Promise.all(
          Object.keys(validations).reduce((promises, fieldName) => {
            if (Array.isArray(modelFields[fieldName])) {
              promises.push(
                ...modelFields[fieldName].map((item) =>
                  runValidationTasks(fieldName, item)
                )
              );
              return promises;
            }
            promises.push(
              runValidationTasks(fieldName, modelFields[fieldName])
            );
            return promises;
          }, [])
        );
        if (validationResponses.some((r) => r.hasError)) {
          return;
        }
        if (onSubmit) {
          modelFields = onSubmit(modelFields);
        }
        try {
          Object.entries(modelFields).forEach(([key, value]) => {
            if (typeof value === "string" && value.trim() === "") {
              modelFields[key] = undefined;
            }
          });
          await DataStore.save(
            Product.copyOf(productRecord, (updated) => {
              Object.assign(updated, modelFields);
            })
          );
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            onError(modelFields, err.message);
          }
        }
      }}
      {...getOverrideProps(overrides, "ProductUpdateForm")}
      {...rest}
    >
      <TextField
        label="Sku"
        isRequired={false}
        isReadOnly={false}
        value={sku}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku: value,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.sku ?? value;
          }
          if (errors.sku?.hasError) {
            runValidationTasks("sku", value);
          }
          setSku(value);
        }}
        onBlur={() => runValidationTasks("sku", sku)}
        errorMessage={errors.sku?.errorMessage}
        hasError={errors.sku?.hasError}
        {...getOverrideProps(overrides, "sku")}
      ></TextField>
      <TextField
        label="Name"
        isRequired={false}
        isReadOnly={false}
        value={name}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name: value,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.name ?? value;
          }
          if (errors.name?.hasError) {
            runValidationTasks("name", value);
          }
          setName(value);
        }}
        onBlur={() => runValidationTasks("name", name)}
        errorMessage={errors.name?.errorMessage}
        hasError={errors.name?.hasError}
        {...getOverrideProps(overrides, "name")}
      ></TextField>
      <TextField
        label="Code"
        isRequired={false}
        isReadOnly={false}
        value={code}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code: value,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.code ?? value;
          }
          if (errors.code?.hasError) {
            runValidationTasks("code", value);
          }
          setCode(value);
        }}
        onBlur={() => runValidationTasks("code", code)}
        errorMessage={errors.code?.errorMessage}
        hasError={errors.code?.hasError}
        {...getOverrideProps(overrides, "code")}
      ></TextField>
      <TextField
        label="Price"
        isRequired={false}
        isReadOnly={false}
        value={price}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price: value,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.price ?? value;
          }
          if (errors.price?.hasError) {
            runValidationTasks("price", value);
          }
          setPrice(value);
        }}
        onBlur={() => runValidationTasks("price", price)}
        errorMessage={errors.price?.errorMessage}
        hasError={errors.price?.hasError}
        {...getOverrideProps(overrides, "price")}
      ></TextField>
      <TextField
        label="Taxes"
        isRequired={false}
        isReadOnly={false}
        value={taxes}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes: value,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.taxes ?? value;
          }
          if (errors.taxes?.hasError) {
            runValidationTasks("taxes", value);
          }
          setTaxes(value);
        }}
        onBlur={() => runValidationTasks("taxes", taxes)}
        errorMessage={errors.taxes?.errorMessage}
        hasError={errors.taxes?.hasError}
        {...getOverrideProps(overrides, "taxes")}
      ></TextField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags: values,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            values = result?.tags ?? values;
          }
          setTags(values);
          setCurrentTagsValue("");
        }}
        currentFieldValue={currentTagsValue}
        label={"Tags"}
        items={tags}
        hasError={errors?.tags?.hasError}
        errorMessage={errors?.tags?.errorMessage}
        setFieldValue={setCurrentTagsValue}
        inputFieldRef={tagsRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Tags"
          isRequired={false}
          isReadOnly={false}
          value={currentTagsValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.tags?.hasError) {
              runValidationTasks("tags", value);
            }
            setCurrentTagsValue(value);
          }}
          onBlur={() => runValidationTasks("tags", currentTagsValue)}
          errorMessage={errors.tags?.errorMessage}
          hasError={errors.tags?.hasError}
          ref={tagsRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "tags")}
        ></TextField>
      </ArrayField>
      <TextField
        label="Gender"
        isRequired={false}
        isReadOnly={false}
        value={gender}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender: value,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.gender ?? value;
          }
          if (errors.gender?.hasError) {
            runValidationTasks("gender", value);
          }
          setGender(value);
        }}
        onBlur={() => runValidationTasks("gender", gender)}
        errorMessage={errors.gender?.errorMessage}
        hasError={errors.gender?.hasError}
        {...getOverrideProps(overrides, "gender")}
      ></TextField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes: values,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            values = result?.sizes ?? values;
          }
          setSizes(values);
          setCurrentSizesValue("");
        }}
        currentFieldValue={currentSizesValue}
        label={"Sizes"}
        items={sizes}
        hasError={errors?.sizes?.hasError}
        errorMessage={errors?.sizes?.errorMessage}
        setFieldValue={setCurrentSizesValue}
        inputFieldRef={sizesRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Sizes"
          isRequired={false}
          isReadOnly={false}
          value={currentSizesValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.sizes?.hasError) {
              runValidationTasks("sizes", value);
            }
            setCurrentSizesValue(value);
          }}
          onBlur={() => runValidationTasks("sizes", currentSizesValue)}
          errorMessage={errors.sizes?.errorMessage}
          hasError={errors.sizes?.hasError}
          ref={sizesRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "sizes")}
        ></TextField>
      </ArrayField>
      <TextField
        label="Publish"
        isRequired={false}
        isReadOnly={false}
        value={publish}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish: value,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.publish ?? value;
          }
          if (errors.publish?.hasError) {
            runValidationTasks("publish", value);
          }
          setPublish(value);
        }}
        onBlur={() => runValidationTasks("publish", publish)}
        errorMessage={errors.publish?.errorMessage}
        hasError={errors.publish?.hasError}
        {...getOverrideProps(overrides, "publish")}
      ></TextField>
      <TextField
        label="Cover url"
        isRequired={false}
        isReadOnly={false}
        value={coverUrl}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl: value,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.coverUrl ?? value;
          }
          if (errors.coverUrl?.hasError) {
            runValidationTasks("coverUrl", value);
          }
          setCoverUrl(value);
        }}
        onBlur={() => runValidationTasks("coverUrl", coverUrl)}
        errorMessage={errors.coverUrl?.errorMessage}
        hasError={errors.coverUrl?.hasError}
        {...getOverrideProps(overrides, "coverUrl")}
      ></TextField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images: values,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            values = result?.images ?? values;
          }
          setImages(values);
          setCurrentImagesValue("");
        }}
        currentFieldValue={currentImagesValue}
        label={"Images"}
        items={images}
        hasError={errors?.images?.hasError}
        errorMessage={errors?.images?.errorMessage}
        setFieldValue={setCurrentImagesValue}
        inputFieldRef={imagesRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Images"
          isRequired={false}
          isReadOnly={false}
          value={currentImagesValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.images?.hasError) {
              runValidationTasks("images", value);
            }
            setCurrentImagesValue(value);
          }}
          onBlur={() => runValidationTasks("images", currentImagesValue)}
          errorMessage={errors.images?.errorMessage}
          hasError={errors.images?.hasError}
          ref={imagesRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "images")}
        ></TextField>
      </ArrayField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors: values,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            values = result?.colors ?? values;
          }
          setColors(values);
          setCurrentColorsValue("");
        }}
        currentFieldValue={currentColorsValue}
        label={"Colors"}
        items={colors}
        hasError={errors?.colors?.hasError}
        errorMessage={errors?.colors?.errorMessage}
        setFieldValue={setCurrentColorsValue}
        inputFieldRef={colorsRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Colors"
          isRequired={true}
          isReadOnly={false}
          value={currentColorsValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.colors?.hasError) {
              runValidationTasks("colors", value);
            }
            setCurrentColorsValue(value);
          }}
          onBlur={() => runValidationTasks("colors", currentColorsValue)}
          errorMessage={errors.colors?.errorMessage}
          hasError={errors.colors?.hasError}
          ref={colorsRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "colors")}
        ></TextField>
      </ArrayField>
      <TextField
        label="Quantity"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={quantity}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity: value,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.quantity ?? value;
          }
          if (errors.quantity?.hasError) {
            runValidationTasks("quantity", value);
          }
          setQuantity(value);
        }}
        onBlur={() => runValidationTasks("quantity", quantity)}
        errorMessage={errors.quantity?.errorMessage}
        hasError={errors.quantity?.hasError}
        {...getOverrideProps(overrides, "quantity")}
      ></TextField>
      <TextField
        label="Category"
        isRequired={false}
        isReadOnly={false}
        value={category}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category: value,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.category ?? value;
          }
          if (errors.category?.hasError) {
            runValidationTasks("category", value);
          }
          setCategory(value);
        }}
        onBlur={() => runValidationTasks("category", category)}
        errorMessage={errors.category?.errorMessage}
        hasError={errors.category?.hasError}
        {...getOverrideProps(overrides, "category")}
      ></TextField>
      <TextField
        label="Available"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={available}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available: value,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.available ?? value;
          }
          if (errors.available?.hasError) {
            runValidationTasks("available", value);
          }
          setAvailable(value);
        }}
        onBlur={() => runValidationTasks("available", available)}
        errorMessage={errors.available?.errorMessage}
        hasError={errors.available?.hasError}
        {...getOverrideProps(overrides, "available")}
      ></TextField>
      <TextField
        label="Total sold"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalSold}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold: value,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.totalSold ?? value;
          }
          if (errors.totalSold?.hasError) {
            runValidationTasks("totalSold", value);
          }
          setTotalSold(value);
        }}
        onBlur={() => runValidationTasks("totalSold", totalSold)}
        errorMessage={errors.totalSold?.errorMessage}
        hasError={errors.totalSold?.hasError}
        {...getOverrideProps(overrides, "totalSold")}
      ></TextField>
      <TextField
        label="Description"
        isRequired={false}
        isReadOnly={false}
        value={description}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description: value,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.description ?? value;
          }
          if (errors.description?.hasError) {
            runValidationTasks("description", value);
          }
          setDescription(value);
        }}
        onBlur={() => runValidationTasks("description", description)}
        errorMessage={errors.description?.errorMessage}
        hasError={errors.description?.hasError}
        {...getOverrideProps(overrides, "description")}
      ></TextField>
      <TextField
        label="Total ratings"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalRatings}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings: value,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.totalRatings ?? value;
          }
          if (errors.totalRatings?.hasError) {
            runValidationTasks("totalRatings", value);
          }
          setTotalRatings(value);
        }}
        onBlur={() => runValidationTasks("totalRatings", totalRatings)}
        errorMessage={errors.totalRatings?.errorMessage}
        hasError={errors.totalRatings?.hasError}
        {...getOverrideProps(overrides, "totalRatings")}
      ></TextField>
      <TextField
        label="Total reviews"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalReviews}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews: value,
              inventoryType,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.totalReviews ?? value;
          }
          if (errors.totalReviews?.hasError) {
            runValidationTasks("totalReviews", value);
          }
          setTotalReviews(value);
        }}
        onBlur={() => runValidationTasks("totalReviews", totalReviews)}
        errorMessage={errors.totalReviews?.errorMessage}
        hasError={errors.totalReviews?.hasError}
        {...getOverrideProps(overrides, "totalReviews")}
      ></TextField>
      <TextField
        label="Inventory type"
        isRequired={false}
        isReadOnly={false}
        value={inventoryType}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType: value,
              subDescription,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.inventoryType ?? value;
          }
          if (errors.inventoryType?.hasError) {
            runValidationTasks("inventoryType", value);
          }
          setInventoryType(value);
        }}
        onBlur={() => runValidationTasks("inventoryType", inventoryType)}
        errorMessage={errors.inventoryType?.errorMessage}
        hasError={errors.inventoryType?.hasError}
        {...getOverrideProps(overrides, "inventoryType")}
      ></TextField>
      <TextField
        label="Sub description"
        isRequired={false}
        isReadOnly={false}
        value={subDescription}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription: value,
              priceSale,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.subDescription ?? value;
          }
          if (errors.subDescription?.hasError) {
            runValidationTasks("subDescription", value);
          }
          setSubDescription(value);
        }}
        onBlur={() => runValidationTasks("subDescription", subDescription)}
        errorMessage={errors.subDescription?.errorMessage}
        hasError={errors.subDescription?.hasError}
        {...getOverrideProps(overrides, "subDescription")}
      ></TextField>
      <TextField
        label="Price sale"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={priceSale}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale: value,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.priceSale ?? value;
          }
          if (errors.priceSale?.hasError) {
            runValidationTasks("priceSale", value);
          }
          setPriceSale(value);
        }}
        onBlur={() => runValidationTasks("priceSale", priceSale)}
        errorMessage={errors.priceSale?.errorMessage}
        hasError={errors.priceSale?.hasError}
        {...getOverrideProps(overrides, "priceSale")}
      ></TextField>
      <TextField
        label="Created at"
        isRequired={false}
        isReadOnly={false}
        type="datetime-local"
        value={createdAt && convertToLocal(convertTimeStampToDate(createdAt))}
        onChange={(e) => {
          let value =
            e.target.value === "" ? "" : Number(new Date(e.target.value));
          if (onChange) {
            const modelFields = {
              sku,
              name,
              code,
              price,
              taxes,
              tags,
              gender,
              sizes,
              publish,
              coverUrl,
              images,
              colors,
              quantity,
              category,
              available,
              totalSold,
              description,
              totalRatings,
              totalReviews,
              inventoryType,
              subDescription,
              priceSale,
              createdAt: value,
            };
            const result = onChange(modelFields);
            value = result?.createdAt ?? value;
          }
          if (errors.createdAt?.hasError) {
            runValidationTasks("createdAt", value);
          }
          setCreatedAt(value);
        }}
        onBlur={() => runValidationTasks("createdAt", createdAt)}
        errorMessage={errors.createdAt?.errorMessage}
        hasError={errors.createdAt?.hasError}
        {...getOverrideProps(overrides, "createdAt")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Reset"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          isDisabled={!(idProp || productModelProp)}
          {...getOverrideProps(overrides, "ResetButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={
              !(idProp || productModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
