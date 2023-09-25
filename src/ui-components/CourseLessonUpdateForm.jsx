/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

/* eslint-disable */
import * as React from "react";
import {
  Button,
  Flex,
  Grid,
  SwitchField,
  TextField,
} from "@aws-amplify/ui-react";
import { getOverrideProps } from "@aws-amplify/ui-react/internal";
import { fetchByPath, validateField } from "./utils";
import { API } from "aws-amplify";
import { getCourseLesson } from "../graphql/queries";
import { updateCourseLesson } from "../graphql/mutations";
export default function CourseLessonUpdateForm(props) {
  const {
    id: idProp,
    courseLesson: courseLessonModelProp,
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
    title: "",
    duration: "",
    videoPath: "",
    unLocked: false,
    description: "",
    courseID: "",
  };
  const [userID, setUserID] = React.useState(initialValues.userID);
  const [title, setTitle] = React.useState(initialValues.title);
  const [duration, setDuration] = React.useState(initialValues.duration);
  const [videoPath, setVideoPath] = React.useState(initialValues.videoPath);
  const [unLocked, setUnLocked] = React.useState(initialValues.unLocked);
  const [description, setDescription] = React.useState(
    initialValues.description
  );
  const [courseID, setCourseID] = React.useState(initialValues.courseID);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = courseLessonRecord
      ? { ...initialValues, ...courseLessonRecord }
      : initialValues;
    setUserID(cleanValues.userID);
    setTitle(cleanValues.title);
    setDuration(cleanValues.duration);
    setVideoPath(cleanValues.videoPath);
    setUnLocked(cleanValues.unLocked);
    setDescription(cleanValues.description);
    setCourseID(cleanValues.courseID);
    setErrors({});
  };
  const [courseLessonRecord, setCourseLessonRecord] = React.useState(
    courseLessonModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await API.graphql({
              query: getCourseLesson,
              variables: { id: idProp },
            })
          )?.data?.getCourseLesson
        : courseLessonModelProp;
      setCourseLessonRecord(record);
    };
    queryData();
  }, [idProp, courseLessonModelProp]);
  React.useEffect(resetStateValues, [courseLessonRecord]);
  const validations = {
    userID: [],
    title: [],
    duration: [],
    videoPath: [],
    unLocked: [],
    description: [],
    courseID: [{ type: "Required" }],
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
          title: title ?? null,
          duration: duration ?? null,
          videoPath: videoPath ?? null,
          unLocked: unLocked ?? null,
          description: description ?? null,
          courseID,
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
            query: updateCourseLesson,
            variables: {
              input: {
                id: courseLessonRecord.id,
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
      {...getOverrideProps(overrides, "CourseLessonUpdateForm")}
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
              title,
              duration,
              videoPath,
              unLocked,
              description,
              courseID,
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
        label="Title"
        isRequired={false}
        isReadOnly={false}
        value={title}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userID,
              title: value,
              duration,
              videoPath,
              unLocked,
              description,
              courseID,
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
      <TextField
        label="Duration"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={duration}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              userID,
              title,
              duration: value,
              videoPath,
              unLocked,
              description,
              courseID,
            };
            const result = onChange(modelFields);
            value = result?.duration ?? value;
          }
          if (errors.duration?.hasError) {
            runValidationTasks("duration", value);
          }
          setDuration(value);
        }}
        onBlur={() => runValidationTasks("duration", duration)}
        errorMessage={errors.duration?.errorMessage}
        hasError={errors.duration?.hasError}
        {...getOverrideProps(overrides, "duration")}
      ></TextField>
      <TextField
        label="Video path"
        isRequired={false}
        isReadOnly={false}
        value={videoPath}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userID,
              title,
              duration,
              videoPath: value,
              unLocked,
              description,
              courseID,
            };
            const result = onChange(modelFields);
            value = result?.videoPath ?? value;
          }
          if (errors.videoPath?.hasError) {
            runValidationTasks("videoPath", value);
          }
          setVideoPath(value);
        }}
        onBlur={() => runValidationTasks("videoPath", videoPath)}
        errorMessage={errors.videoPath?.errorMessage}
        hasError={errors.videoPath?.hasError}
        {...getOverrideProps(overrides, "videoPath")}
      ></TextField>
      <SwitchField
        label="Un locked"
        defaultChecked={false}
        isDisabled={false}
        isChecked={unLocked}
        onChange={(e) => {
          let value = e.target.checked;
          if (onChange) {
            const modelFields = {
              userID,
              title,
              duration,
              videoPath,
              unLocked: value,
              description,
              courseID,
            };
            const result = onChange(modelFields);
            value = result?.unLocked ?? value;
          }
          if (errors.unLocked?.hasError) {
            runValidationTasks("unLocked", value);
          }
          setUnLocked(value);
        }}
        onBlur={() => runValidationTasks("unLocked", unLocked)}
        errorMessage={errors.unLocked?.errorMessage}
        hasError={errors.unLocked?.hasError}
        {...getOverrideProps(overrides, "unLocked")}
      ></SwitchField>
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
              title,
              duration,
              videoPath,
              unLocked,
              description: value,
              courseID,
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
        label="Course id"
        isRequired={true}
        isReadOnly={false}
        value={courseID}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userID,
              title,
              duration,
              videoPath,
              unLocked,
              description,
              courseID: value,
            };
            const result = onChange(modelFields);
            value = result?.courseID ?? value;
          }
          if (errors.courseID?.hasError) {
            runValidationTasks("courseID", value);
          }
          setCourseID(value);
        }}
        onBlur={() => runValidationTasks("courseID", courseID)}
        errorMessage={errors.courseID?.errorMessage}
        hasError={errors.courseID?.hasError}
        {...getOverrideProps(overrides, "courseID")}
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
          isDisabled={!(idProp || courseLessonModelProp)}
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
              !(idProp || courseLessonModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
