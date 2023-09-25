/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

/* eslint-disable */
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { getOverrideProps } from "@aws-amplify/ui-react/internal";
import { fetchByPath, validateField } from "./utils";
import { API } from "aws-amplify";
import { getCourseTeacher } from "../graphql/queries";
import { updateCourseTeacher } from "../graphql/mutations";
export default function CourseTeacherUpdateForm(props) {
  const {
    id: idProp,
    courseTeacher: courseTeacherModelProp,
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
    role: "",
    ratingNumber: "",
    totalCourses: "",
    totalReviews: "",
    totalStudents: "",
    courseID: "",
  };
  const [userID, setUserID] = React.useState(initialValues.userID);
  const [role, setRole] = React.useState(initialValues.role);
  const [ratingNumber, setRatingNumber] = React.useState(
    initialValues.ratingNumber
  );
  const [totalCourses, setTotalCourses] = React.useState(
    initialValues.totalCourses
  );
  const [totalReviews, setTotalReviews] = React.useState(
    initialValues.totalReviews
  );
  const [totalStudents, setTotalStudents] = React.useState(
    initialValues.totalStudents
  );
  const [courseID, setCourseID] = React.useState(initialValues.courseID);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = courseTeacherRecord
      ? { ...initialValues, ...courseTeacherRecord }
      : initialValues;
    setUserID(cleanValues.userID);
    setRole(cleanValues.role);
    setRatingNumber(cleanValues.ratingNumber);
    setTotalCourses(cleanValues.totalCourses);
    setTotalReviews(cleanValues.totalReviews);
    setTotalStudents(cleanValues.totalStudents);
    setCourseID(cleanValues.courseID);
    setErrors({});
  };
  const [courseTeacherRecord, setCourseTeacherRecord] = React.useState(
    courseTeacherModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await API.graphql({
              query: getCourseTeacher,
              variables: { id: idProp },
            })
          )?.data?.getCourseTeacher
        : courseTeacherModelProp;
      setCourseTeacherRecord(record);
    };
    queryData();
  }, [idProp, courseTeacherModelProp]);
  React.useEffect(resetStateValues, [courseTeacherRecord]);
  const validations = {
    userID: [],
    role: [],
    ratingNumber: [],
    totalCourses: [],
    totalReviews: [],
    totalStudents: [],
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
          role: role ?? null,
          ratingNumber: ratingNumber ?? null,
          totalCourses: totalCourses ?? null,
          totalReviews: totalReviews ?? null,
          totalStudents: totalStudents ?? null,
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
            query: updateCourseTeacher,
            variables: {
              input: {
                id: courseTeacherRecord.id,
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
      {...getOverrideProps(overrides, "CourseTeacherUpdateForm")}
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
              role,
              ratingNumber,
              totalCourses,
              totalReviews,
              totalStudents,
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
        label="Role"
        isRequired={false}
        isReadOnly={false}
        value={role}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              userID,
              role: value,
              ratingNumber,
              totalCourses,
              totalReviews,
              totalStudents,
              courseID,
            };
            const result = onChange(modelFields);
            value = result?.role ?? value;
          }
          if (errors.role?.hasError) {
            runValidationTasks("role", value);
          }
          setRole(value);
        }}
        onBlur={() => runValidationTasks("role", role)}
        errorMessage={errors.role?.errorMessage}
        hasError={errors.role?.hasError}
        {...getOverrideProps(overrides, "role")}
      ></TextField>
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
              role,
              ratingNumber: value,
              totalCourses,
              totalReviews,
              totalStudents,
              courseID,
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
        label="Total courses"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={totalCourses}
        onChange={(e) => {
          let value = isNaN(parseInt(e.target.value))
            ? e.target.value
            : parseInt(e.target.value);
          if (onChange) {
            const modelFields = {
              userID,
              role,
              ratingNumber,
              totalCourses: value,
              totalReviews,
              totalStudents,
              courseID,
            };
            const result = onChange(modelFields);
            value = result?.totalCourses ?? value;
          }
          if (errors.totalCourses?.hasError) {
            runValidationTasks("totalCourses", value);
          }
          setTotalCourses(value);
        }}
        onBlur={() => runValidationTasks("totalCourses", totalCourses)}
        errorMessage={errors.totalCourses?.errorMessage}
        hasError={errors.totalCourses?.hasError}
        {...getOverrideProps(overrides, "totalCourses")}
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
              role,
              ratingNumber,
              totalCourses,
              totalReviews: value,
              totalStudents,
              courseID,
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
              role,
              ratingNumber,
              totalCourses,
              totalReviews,
              totalStudents: value,
              courseID,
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
              role,
              ratingNumber,
              totalCourses,
              totalReviews,
              totalStudents,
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
          isDisabled={!(idProp || courseTeacherModelProp)}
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
              !(idProp || courseTeacherModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
