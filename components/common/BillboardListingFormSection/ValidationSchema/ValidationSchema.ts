import * as yup from 'yup';
import { MediaTypeEnum, FinanceOptionEnum } from '../types';

export const validationSchema = yup.object().shape({
    contact_info: yup.object({
        user_first_name: yup.string().required("First name is required"),
        user_last_name: yup.string().required("Last name is required"),
        user_email: yup
            .string()
            .email("Invalid email address")
            .required("Email is required"),
        user_password: yup
            .string()
            .min(5, "Password must be at least 5 characters")
            .matches(/(?=.*[a-z])/, "Password must have at least one lowercase letter")
            .matches(/(?=.*[A-Z])/, "Password must have at least one uppercase letter")
            .matches(/(?=.*\d)/, "Password must have at least one number")
            .required("Password is required"),
        user_phone: yup.string().required("Phone is required"),
        user_company: yup.string().notRequired(),
        user_website_url: yup.string().url("Invalid URL").notRequired(),
    }).default(undefined).notRequired(),
    listing_location: yup.object().shape({
        type: yup.string().oneOf(["Point"]).required(),
        coordinates: yup.array().of(yup.number().typeError("Must be a number").required()).min(2, "Coordinates must have at least 2 values").required("Coordinates are required"),
        country: yup.string().required("Country is required"),
        state: yup.string().required("State is required"),
        city: yup.string().required("City is required"),
        address: yup.string().required("Address is required"),
        latitude: yup.number().typeError("Must be a number").required("Latitude is required"),
        longitude: yup.number().typeError("Must be a number").required("Longitude is required"),
    }),
    property: yup.object().shape({
        price: yup.number().typeError("Must be a number").required("Price is required").positive("Price must be positive"),
        title: yup.string().required("Title is required"),
        description: yup.string().required("Description is required"),
        finance_options: yup
            .array()
            .of(yup.string().oneOf(Object.values(FinanceOptionEnum)))
            .when("$listingType", (listingType, schema) => {
                const lt = Array.isArray(listingType) ? listingType[0] : listingType;
                console.log(listingType)
                if (lt === "sale") {
                    return schema
                        .min(1, "Select at least one finance option")
                        .required("Finance options are required");
                }
                return schema.notRequired();
            }),
        distressed: yup.string().notRequired(), // expecting a 'yes' or 'no' string which you'll convert on submission
    }),
    details: yup.object().shape({
        daily_circulation: yup
            .number()
            .transform((value, originalValue) => {
                return originalValue === '' ? null : value;
            })
            .typeError("Must be a number")
            .nullable()
            .notRequired(),
        media_type: yup
            .array()
            .of(yup.string().oneOf(Object.values(MediaTypeEnum)))
            .min(1, "Select at least one media type")
            .required("Media type is required"),
        visibility_direction: yup.string(),
        view: yup.string().nullable(),
        size: yup.object().shape({
            width: yup
                .number()
                .transform((value, originalValue) => {
                    return originalValue === '' ? null : value;
                })
                .typeError("Must be a number")
                .nullable()
                .required(),
            height: yup
                .number()
                .transform((value, originalValue) => {
                    return originalValue === '' ? null : value;
                })
                .typeError("Must be a number")
                .nullable()
                .required(),
        }),
        images: yup.array().of(yup.mixed()).nullable(),
        attachments: yup.array().of(yup.mixed()).nullable(),
        illuminated: yup.string().notRequired(), // you’ll convert to boolean when needed
        video_url: yup.array().of(yup.mixed()).nullable(),
    }),
    listingType: yup.string().oneOf(["rent", "sale"]).required("Listing type is required"),
});
