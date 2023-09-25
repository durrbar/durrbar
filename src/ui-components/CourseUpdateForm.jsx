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
  SwitchField,
  Text,
  TextField,
  useTheme,
} from "@aws-amplify/ui-react";
import { getOverrideProps } from "@aws-amplify/ui-react/internal";
import { fetchByPath, validateField } from "./utils";
import { API } from "aws-amplify";
import { getCourse } from "../graphql/queries";
import { updateCourse } from "../graphql/mutations";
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
  runValidationTasks,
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
    const { hasError } = runValidationTasks();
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
          <Button size="small" variation="link" onClick={addItem}>
            {selectedBadgeIndex !== undefined ? "Save" : "Add"}
          </Button>
        </Flex>
      )}
      {arraySection}
    </React.Fragment>
  );
}
export default function CourseUpdateForm(props) {
  const {
    id: idProp,
    course: courseModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    userID: "",
    slug: "",
    price: "",
    level: "",
    coverUrl: "",
    category: "",
    skills: [],
    priceSale: "",
    resources: "",
    totalHours: "",
    description: "",
    bestSeller: false,
    languages: [],
    learnList: [],
    ratingNumber: "",
    totalQuizzes: "",
    totalReviews: "",
    totalStudents: "",
  };
  const [userID, setUserID] = React.useState(initialValues.userID);
  const [slug, setSlug] = React.useState(initialValues.slug);
  const [price, setPrice] = React.useState(initialValues.price);
  const [level, setLevel] = React.useState(initialValues.level);
  const [coverUrl, setCoverUrl] = React.useState(initialValues.coverUrl);
  const [category, setCategory] = React.useState(initialValues.category);
  const [skills, setSkills] = React.useState(initialValues.skills);
  const [priceSale, setPriceSale] = React.useState(initialValues.priceSale);
  const [resources, setResources] = React.useState(initialValues.resources);
  const [totalHours, setTotalHours] = React.useState(initialValues.totalHours);
  const [description, setDescription] = React.useState(
    initialValues.description
  );
  const [bestSeller, setBestSeller] = React.useState(initialValues.bestSeller);
  const [languages, setLanguages] = React.useState(initialValues.languages);
  const [learnList, setLearnList] = React.useState(initialValues.learnList);
  const [ratingNumber, setRatingNumber] = React.useState(
    initialValues.ratingNumber
  );
  const [totalQuizzes, setTotalQuizzes] = React.useState(
    initialValues.totalQuizzes
  );
  const [totalReviews, setTotalReviews] = React.useState(
    initialValues.totalReviews
  );
  const [totalStudents, setTotalStudents] = React.useState(
    initialValues.totalStudents
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = courseRecord
      ? { ...initialValues, ...courseRecord }
      : initialValues;
    setUserID(cleanValues.userID);
    setSlug(cleanValues.slug);
    setPrice(cleanValues.price);
    setLevel(cleanValues.level);
    setCoverUrl(cleanValues.coverUrl);
    setCategory(cleanValues.category);
    setSkills(cleanValues.skills ?? []);
    setCurrentSkillsValue("");
    setPriceSale(cleanValues.priceSale);
    setResources(cleanValues.resources);
    setTotalHours(cleanValues.totalHours);
    setDescription(cleanValues.description);
    setBestSeller(cleanValues.bestSeller);
    setLanguages(cleanValues.languages ?? []);
    setCurrentLanguagesValue("");
    setLearnList(cleanValues.learnList ?? []);
    setCurrentLearnListValue("");
    setRatingNumber(cleanValues.ratingNumber);
    setTotalQuizzes(cleanValues.totalQuizzes);
    setTotalReviews(cleanValues.totalReviews);
    setTotalStudents(cleanValues.totalStudents);
    setErrors({});
  };
  const [courseRecord, setCourseRecord] = React.useState(courseModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await API.graphql({
              query: getCourse,
              variables: { id: idProp },
            })
          )?.data?.getCourse
        : courseModelProp;
      setCourseRecord(record);
    };
    queryData();
  }, [idProp, courseModelProp]);
  React.useEffect(resetStateValues, [courseRecord]);
  const [currentSkillsValue, setCurrentSkillsValue] = React.useState("");
  const skillsRef = React.createRef();
  const [currentLanguagesValue, setCurrentLanguagesValue] = React.useState("");
  const languagesRef = React.createRef();
  const [currentLearnListValue, setCurrentLearnListValue] = React.useState("");
  const learnListRef = React.createRef();
  const validations = {
    userID: [],
    slug: [],
    price: [],
    level: [],
    coverUrl: [],
    category: [],
    skills: [],
    priceSale: [],
    resources: [],
    totalHours: [],
    description: [],
    bestSeller: [],
    languages: [],
    learnList: [],
    ratingNumber: [],
    totalQuizzes: [],
    totalReviews: [],
    totalStudents: [],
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
  return (
    <Grid
      as="form"
      rowGap="15px"
      columnGap="15px"
      padding="20px"
      onSubmit={async (event) => {
        event.preventDefault();
        let modelFields = {
          userID: userID ?? null,
          slug: slug ?? null,
          price: price ?? null,
          level: level ?? null,
          coverUrl: coverUrl ?? null,
          category: category ?? null,
          skills: skills ?? null,
          priceSale: priceSale ?? null,
          resources: resources ?? null,
          totalHours: totalHours ?? null,
          description: description ?? null,
          bestSeller: bestSeller ?? null,
          languages: languages ?? null,
          learnList: learnList ?? null,
          ratingNumber: ratingNumber ?? null,
          totalQuizzes: totalQuizzes ?? null,
          totalReviews: totalReviews ?? null,
          totalStudents: totalStudents ?? null,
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
            if (typeof value === "string" && value === "") {
              modelFields[key] = null;
            }
          });
          await API.graphql({
            query: updateCourse,
            variables: {
              input: {
                id: courseRecord.id,
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "CourseUpdateForm")}
      {...rest}
    >
      <TextField
        label="User id"
        isRequired={false}
        isReadOnly={false}
        value={userID}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userID: value,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            value = result?.userID ?? value;
          }
          if (errors.userID?.hasError) {
            runValidationTasks("userID", value);
          }
          setUserID(value);
        }}
        onBlur={() => runValidationTasks("userID", userID)}
        errorMessage={errors.userID?.errorMessage}
        hasError={errors.userID?.hasError}
        {...getOverrideProps(overrides, "userID")}
      ></TextField>
      <TextField
        label="Slug"
        isRequired={false}
        isReadOnly={false}
        value={slug}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userID,
              slug: value,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            value = result?.slug ?? value;
          }
          if (errors.slug?.hasError) {
            runValidationTasks("slug", value);
          }
          setSlug(value);
        }}
        onBlur={() => runValidationTasks("slug", slug)}
        errorMessage={errors.slug?.errorMessage}
        hasError={errors.slug?.hasError}
        {...getOverrideProps(overrides, "slug")}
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
              userID,
              slug,
              price: value,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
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
        label="Level"
        isRequired={false}
        isReadOnly={false}
        value={level}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level: value,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            value = result?.level ?? value;
          }
          if (errors.level?.hasError) {
            runValidationTasks("level", value);
          }
          setLevel(value);
        }}
        onBlur={() => runValidationTasks("level", level)}
        errorMessage={errors.level?.errorMessage}
        hasError={errors.level?.hasError}
        {...getOverrideProps(overrides, "level")}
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
              userID,
              slug,
              price,
              level,
              coverUrl: value,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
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
        label="Category"
        isRequired={false}
        isReadOnly={false}
        value={category}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level,
              coverUrl,
              category: value,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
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
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills: values,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            values = result?.skills ?? values;
          }
          setSkills(values);
          setCurrentSkillsValue("");
        }}
        currentFieldValue={currentSkillsValue}
        label={"Skills"}
        items={skills}
        hasError={errors?.skills?.hasError}
        runValidationTasks={async () =>
          await runValidationTasks("skills", currentSkillsValue)
        }
        errorMessage={errors?.skills?.errorMessage}
        setFieldValue={setCurrentSkillsValue}
        inputFieldRef={skillsRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Skills"
          isRequired={false}
          isReadOnly={false}
          value={currentSkillsValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.skills?.hasError) {
              runValidationTasks("skills", value);
            }
            setCurrentSkillsValue(value);
          }}
          onBlur={() => runValidationTasks("skills", currentSkillsValue)}
          errorMessage={errors.skills?.errorMessage}
          hasError={errors.skills?.hasError}
          ref={skillsRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "skills")}
        ></TextField>
      </ArrayField>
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
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale: value,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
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
        label="Resources"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={resources}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources: value,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            value = result?.resources ?? value;
          }
          if (errors.resources?.hasError) {
            runValidationTasks("resources", value);
          }
          setResources(value);
        }}
        onBlur={() => runValidationTasks("resources", resources)}
        errorMessage={errors.resources?.errorMessage}
        hasError={errors.resources?.hasError}
        {...getOverrideProps(overrides, "resources")}
      ></TextField>
      <TextField
        label="Total hours"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalHours}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours: value,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            value = result?.totalHours ?? value;
          }
          if (errors.totalHours?.hasError) {
            runValidationTasks("totalHours", value);
          }
          setTotalHours(value);
        }}
        onBlur={() => runValidationTasks("totalHours", totalHours)}
        errorMessage={errors.totalHours?.errorMessage}
        hasError={errors.totalHours?.hasError}
        {...getOverrideProps(overrides, "totalHours")}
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
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description: value,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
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
      <SwitchField
        label="Best seller"
        defaultChecked={false}
        isDisabled={false}
        isChecked={bestSeller}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller: value,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            value = result?.bestSeller ?? value;
          }
          if (errors.bestSeller?.hasError) {
            runValidationTasks("bestSeller", value);
          }
          setBestSeller(value);
        }}
        onBlur={() => runValidationTasks("bestSeller", bestSeller)}
        errorMessage={errors.bestSeller?.errorMessage}
        hasError={errors.bestSeller?.hasError}
        {...getOverrideProps(overrides, "bestSeller")}
      ></SwitchField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages: values,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            values = result?.languages ?? values;
          }
          setLanguages(values);
          setCurrentLanguagesValue("");
        }}
        currentFieldValue={currentLanguagesValue}
        label={"Languages"}
        items={languages}
        hasError={errors?.languages?.hasError}
        runValidationTasks={async () =>
          await runValidationTasks("languages", currentLanguagesValue)
        }
        errorMessage={errors?.languages?.errorMessage}
        setFieldValue={setCurrentLanguagesValue}
        inputFieldRef={languagesRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Languages"
          isRequired={false}
          isReadOnly={false}
          value={currentLanguagesValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.languages?.hasError) {
              runValidationTasks("languages", value);
            }
            setCurrentLanguagesValue(value);
          }}
          onBlur={() => runValidationTasks("languages", currentLanguagesValue)}
          errorMessage={errors.languages?.errorMessage}
          hasError={errors.languages?.hasError}
          ref={languagesRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "languages")}
        ></TextField>
      </ArrayField>
      <ArrayField
        onChange={async (items) => {
          let values = items;
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList: values,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            values = result?.learnList ?? values;
          }
          setLearnList(values);
          setCurrentLearnListValue("");
        }}
        currentFieldValue={currentLearnListValue}
        label={"Learn list"}
        items={learnList}
        hasError={errors?.learnList?.hasError}
        runValidationTasks={async () =>
          await runValidationTasks("learnList", currentLearnListValue)
        }
        errorMessage={errors?.learnList?.errorMessage}
        setFieldValue={setCurrentLearnListValue}
        inputFieldRef={learnListRef}
        defaultFieldValue={""}
      >
        <TextField
          label="Learn list"
          isRequired={false}
          isReadOnly={false}
          value={currentLearnListValue}
          onChange={(e) => {
            let { value } = e.target;
            if (errors.learnList?.hasError) {
              runValidationTasks("learnList", value);
            }
            setCurrentLearnListValue(value);
          }}
          onBlur={() => runValidationTasks("learnList", currentLearnListValue)}
          errorMessage={errors.learnList?.errorMessage}
          hasError={errors.learnList?.hasError}
          ref={learnListRef}
          labelHidden={true}
          {...getOverrideProps(overrides, "learnList")}
        ></TextField>
      </ArrayField>
      <TextField
        label="Rating number"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={ratingNumber}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber: value,
              totalQuizzes,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            value = result?.ratingNumber ?? value;
          }
          if (errors.ratingNumber?.hasError) {
            runValidationTasks("ratingNumber", value);
          }
          setRatingNumber(value);
        }}
        onBlur={() => runValidationTasks("ratingNumber", ratingNumber)}
        errorMessage={errors.ratingNumber?.errorMessage}
        hasError={errors.ratingNumber?.hasError}
        {...getOverrideProps(overrides, "ratingNumber")}
      ></TextField>
      <TextField
        label="Total quizzes"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalQuizzes}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes: value,
              totalReviews,
              totalStudents,
            };
            const result = onChange(modelFields);
            value = result?.totalQuizzes ?? value;
          }
          if (errors.totalQuizzes?.hasError) {
            runValidationTasks("totalQuizzes", value);
          }
          setTotalQuizzes(value);
        }}
        onBlur={() => runValidationTasks("totalQuizzes", totalQuizzes)}
        errorMessage={errors.totalQuizzes?.errorMessage}
        hasError={errors.totalQuizzes?.hasError}
        {...getOverrideProps(overrides, "totalQuizzes")}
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
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews: value,
              totalStudents,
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
        label="Total students"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalStudents}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              userID,
              slug,
              price,
              level,
              coverUrl,
              category,
              skills,
              priceSale,
              resources,
              totalHours,
              description,
              bestSeller,
              languages,
              learnList,
              ratingNumber,
              totalQuizzes,
              totalReviews,
              totalStudents: value,
            };
            const result = onChange(modelFields);
            value = result?.totalStudents ?? value;
          }
          if (errors.totalStudents?.hasError) {
            runValidationTasks("totalStudents", value);
          }
          setTotalStudents(value);
        }}
        onBlur={() => runValidationTasks("totalStudents", totalStudents)}
        errorMessage={errors.totalStudents?.errorMessage}
        hasError={errors.totalStudents?.hasError}
        {...getOverrideProps(overrides, "totalStudents")}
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
          isDisabled={!(idProp || courseModelProp)}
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
              !(idProp || courseModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
