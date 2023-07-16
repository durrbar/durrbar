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
import { Post } from "../models";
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
export default function PostUpdateForm(props) {
  const {
    id: idProp,
    post: postModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    title: "",
    tags: [],
    publish: "",
    content: "",
    coverUrl: "",
    metaTitle: "",
    totalViews: "",
    totalShares: "",
    description: "",
    totalComments: "",
    totalFavorites: "",
    metaKeywords: [],
    metaDescription: "",
    createdAt: "",
  };
  const [title, setTitle] = React.useState(initialValues.title);
  const [tags, setTags] = React.useState(initialValues.tags);
  const [publish, setPublish] = React.useState(initialValues.publish);
  const [content, setContent] = React.useState(initialValues.content);
  const [coverUrl, setCoverUrl] = React.useState(initialValues.coverUrl);
  const [metaTitle, setMetaTitle] = React.useState(initialValues.metaTitle);
  const [totalViews, setTotalViews] = React.useState(initialValues.totalViews);
  const [totalShares, setTotalShares] = React.useState(
    initialValues.totalShares
  );
  const [description, setDescription] = React.useState(
    initialValues.description
  );
  const [totalComments, setTotalComments] = React.useState(
    initialValues.totalComments
  );
  const [totalFavorites, setTotalFavorites] = React.useState(
    initialValues.totalFavorites
  );
  const [metaKeywords, setMetaKeywords] = React.useState(
    initialValues.metaKeywords
  );
  const [metaDescription, setMetaDescription] = React.useState(
    initialValues.metaDescription
  );
  const [createdAt, setCreatedAt] = React.useState(initialValues.createdAt);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = postRecord
      ? { ...initialValues, ...postRecord }
      : initialValues;
    setTitle(cleanValues.title);
    setTags(cleanValues.tags ?? []);
    setCurrentTagsValue("");
    setPublish(cleanValues.publish);
    setContent(cleanValues.content);
    setCoverUrl(cleanValues.coverUrl);
    setMetaTitle(cleanValues.metaTitle);
    setTotalViews(cleanValues.totalViews);
    setTotalShares(cleanValues.totalShares);
    setDescription(cleanValues.description);
    setTotalComments(cleanValues.totalComments);
    setTotalFavorites(cleanValues.totalFavorites);
    setMetaKeywords(cleanValues.metaKeywords ?? []);
    setCurrentMetaKeywordsValue("");
    setMetaDescription(cleanValues.metaDescription);
    setCreatedAt(cleanValues.createdAt);
    setErrors({});
  };
  const [postRecord, setPostRecord] = React.useState(postModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? await DataStore.query(Post, idProp)
        : postModelProp;
      setPostRecord(record);
    };
    queryData();
  }, [idProp, postModelProp]);
  React.useEffect(resetStateValues, [postRecord]);
  const [currentTagsValue, setCurrentTagsValue] = React.useState("");
  const tagsRef = React.createRef();
  const [currentMetaKeywordsValue, setCurrentMetaKeywordsValue] =
    React.useState("");
  const metaKeywordsRef = React.createRef();
  const validations = {
    title: [],
    tags: [],
    publish: [],
    content: [],
    coverUrl: [],
    metaTitle: [],
    totalViews: [],
    totalShares: [],
    description: [],
    totalComments: [],
    totalFavorites: [],
    metaKeywords: [],
    metaDescription: [],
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
          title,
          tags,
          publish,
          content,
          coverUrl,
          metaTitle,
          totalViews,
          totalShares,
          description,
          totalComments,
          totalFavorites,
          metaKeywords,
          metaDescription,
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
            Post.copyOf(postRecord, (updated) => {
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
      {...getOverrideProps(overrides, "PostUpdateForm")}
      {...rest}
    >
      <TextField
        label="Title"
        isRequired={false}
        isReadOnly={false}
        value={title}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title: value,
              tags,
              publish,
              content,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares,
              description,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.title ?? value;
          }
          if (errors.title?.hasError) {
            runValidationTasks("title", value);
          }
          setTitle(value);
        }}
        onBlur={() => runValidationTasks("title", title)}
        errorMessage={errors.title?.errorMessage}
        hasError={errors.title?.hasError}
        {...getOverrideProps(overrides, "title")}
      ></TextField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              title,
              tags: values,
              publish,
              content,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares,
              description,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription,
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
        label="Publish"
        isRequired={false}
        isReadOnly={false}
        value={publish}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              tags,
              publish: value,
              content,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares,
              description,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription,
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
        label="Content"
        isRequired={false}
        isReadOnly={false}
        value={content}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              tags,
              publish,
              content: value,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares,
              description,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.content ?? value;
          }
          if (errors.content?.hasError) {
            runValidationTasks("content", value);
          }
          setContent(value);
        }}
        onBlur={() => runValidationTasks("content", content)}
        errorMessage={errors.content?.errorMessage}
        hasError={errors.content?.hasError}
        {...getOverrideProps(overrides, "content")}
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
              title,
              tags,
              publish,
              content,
              coverUrl: value,
              metaTitle,
              totalViews,
              totalShares,
              description,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription,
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
      <TextField
        label="Meta title"
        isRequired={false}
        isReadOnly={false}
        value={metaTitle}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              tags,
              publish,
              content,
              coverUrl,
              metaTitle: value,
              totalViews,
              totalShares,
              description,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.metaTitle ?? value;
          }
          if (errors.metaTitle?.hasError) {
            runValidationTasks("metaTitle", value);
          }
          setMetaTitle(value);
        }}
        onBlur={() => runValidationTasks("metaTitle", metaTitle)}
        errorMessage={errors.metaTitle?.errorMessage}
        hasError={errors.metaTitle?.hasError}
        {...getOverrideProps(overrides, "metaTitle")}
      ></TextField>
      <TextField
        label="Total views"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalViews}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              title,
              tags,
              publish,
              content,
              coverUrl,
              metaTitle,
              totalViews: value,
              totalShares,
              description,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.totalViews ?? value;
          }
          if (errors.totalViews?.hasError) {
            runValidationTasks("totalViews", value);
          }
          setTotalViews(value);
        }}
        onBlur={() => runValidationTasks("totalViews", totalViews)}
        errorMessage={errors.totalViews?.errorMessage}
        hasError={errors.totalViews?.hasError}
        {...getOverrideProps(overrides, "totalViews")}
      ></TextField>
      <TextField
        label="Total shares"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalShares}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              title,
              tags,
              publish,
              content,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares: value,
              description,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.totalShares ?? value;
          }
          if (errors.totalShares?.hasError) {
            runValidationTasks("totalShares", value);
          }
          setTotalShares(value);
        }}
        onBlur={() => runValidationTasks("totalShares", totalShares)}
        errorMessage={errors.totalShares?.errorMessage}
        hasError={errors.totalShares?.hasError}
        {...getOverrideProps(overrides, "totalShares")}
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
              title,
              tags,
              publish,
              content,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares,
              description: value,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription,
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
        label="Total comments"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalComments}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              title,
              tags,
              publish,
              content,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares,
              description,
              totalComments: value,
              totalFavorites,
              metaKeywords,
              metaDescription,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.totalComments ?? value;
          }
          if (errors.totalComments?.hasError) {
            runValidationTasks("totalComments", value);
          }
          setTotalComments(value);
        }}
        onBlur={() => runValidationTasks("totalComments", totalComments)}
        errorMessage={errors.totalComments?.errorMessage}
        hasError={errors.totalComments?.hasError}
        {...getOverrideProps(overrides, "totalComments")}
      ></TextField>
      <TextField
        label="Total favorites"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalFavorites}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              title,
              tags,
              publish,
              content,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares,
              description,
              totalComments,
              totalFavorites: value,
              metaKeywords,
              metaDescription,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.totalFavorites ?? value;
          }
          if (errors.totalFavorites?.hasError) {
            runValidationTasks("totalFavorites", value);
          }
          setTotalFavorites(value);
        }}
        onBlur={() => runValidationTasks("totalFavorites", totalFavorites)}
        errorMessage={errors.totalFavorites?.errorMessage}
        hasError={errors.totalFavorites?.hasError}
        {...getOverrideProps(overrides, "totalFavorites")}
      ></TextField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              title,
              tags,
              publish,
              content,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares,
              description,
              totalComments,
              totalFavorites,
              metaKeywords: values,
              metaDescription,
              createdAt,
            };
            const result = onChange(modelFields);
            values = result?.metaKeywords ?? values;
          }
          setMetaKeywords(values);
          setCurrentMetaKeywordsValue("");
        }}
        currentFieldValue={currentMetaKeywordsValue}
        label={"Meta keywords"}
        items={metaKeywords}
        hasError={errors?.metaKeywords?.hasError}
        errorMessage={errors?.metaKeywords?.errorMessage}
        setFieldValue={setCurrentMetaKeywordsValue}
        inputFieldRef={metaKeywordsRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Meta keywords"
          isRequired={false}
          isReadOnly={false}
          value={currentMetaKeywordsValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.metaKeywords?.hasError) {
              runValidationTasks("metaKeywords", value);
            }
            setCurrentMetaKeywordsValue(value);
          }}
          onBlur={() =>
            runValidationTasks("metaKeywords", currentMetaKeywordsValue)
          }
          errorMessage={errors.metaKeywords?.errorMessage}
          hasError={errors.metaKeywords?.hasError}
          ref={metaKeywordsRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "metaKeywords")}
        ></TextField>
      </ArrayField>
      <TextField
        label="Meta description"
        isRequired={false}
        isReadOnly={false}
        value={metaDescription}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              title,
              tags,
              publish,
              content,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares,
              description,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription: value,
              createdAt,
            };
            const result = onChange(modelFields);
            value = result?.metaDescription ?? value;
          }
          if (errors.metaDescription?.hasError) {
            runValidationTasks("metaDescription", value);
          }
          setMetaDescription(value);
        }}
        onBlur={() => runValidationTasks("metaDescription", metaDescription)}
        errorMessage={errors.metaDescription?.errorMessage}
        hasError={errors.metaDescription?.hasError}
        {...getOverrideProps(overrides, "metaDescription")}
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
              title,
              tags,
              publish,
              content,
              coverUrl,
              metaTitle,
              totalViews,
              totalShares,
              description,
              totalComments,
              totalFavorites,
              metaKeywords,
              metaDescription,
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
          isDisabled={!(idProp || postModelProp)}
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
              !(idProp || postModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
