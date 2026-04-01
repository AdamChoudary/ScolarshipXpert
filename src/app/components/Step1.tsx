'use client';
import React, { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";
import Select, { SingleValue, ActionMeta } from "react-select";
import { motion } from "framer-motion";
import "react-phone-input-2/lib/style.css";

interface OptionType {
  value: string;
  label: string;
}

interface Language {
  language: string;
  level: string;
}

const nationalities: OptionType[] = [
  { value: "us", label: "United States" },
  { value: "ca", label: "Canada" },
  { value: "pk", label: "Pakistan" },
  // Add more nationalities as needed
];

const genders: OptionType[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

const languageLevels: OptionType[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "fluent", label: "Fluent" },
  { value: "native", label: "Native" },
];

interface Step1Props {
  onSubmit: (data: any) => void;
  initialData?: any;
  setSubmitHandler: (submitHandler: () => void) => void;
}

const Step1: React.FC<Step1Props> = ({ onSubmit, initialData, setSubmitHandler }) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [dateOfBirth, setDateOfBirth] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [countryCode, setCountryCode] = useState<string>("us");
  const [nationality, setNationality] = useState<SingleValue<OptionType>>(null);
  const [gender, setGender] = useState<SingleValue<OptionType>>(null);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [newLanguage, setNewLanguage] = useState<Language>({ language: "", level: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (initialData) {
      setName(initialData[0].name || "");
      setEmail(initialData[0].email || "");
      setDateOfBirth(initialData[0].date_of_birth || "");
      setPhone(initialData[0].phone_no || "");
      setNationality(nationalities.find(n => n.label === initialData[0].nationality) || null);
      setGender(genders.find(g => g.label === initialData[0].gender) || null);
      if (initialData[0].languages) {
        setLanguages(initialData[0].languages.map((lang: { language: string, level: string }) => ({
          language: lang.language,
          level: lang.level
        })));
      }
    }
  }, [initialData]);

  const handleAddLanguage = () => {
    if (newLanguage.language && newLanguage.level) {
      setLanguages([...languages, newLanguage]);
      setNewLanguage({ language: "", level: "" });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewLanguage({ ...newLanguage, [name]: value });
  };

  const handleSelectChange = (selectedOption: SingleValue<OptionType>, actionMeta: ActionMeta<OptionType>) => {
    const { name } = actionMeta;
    setNewLanguage((prevState) => ({
      ...prevState,
      [name as string]: selectedOption ? selectedOption.value : ""
    }));
  };

  const validateField = (field: string, value: string | SingleValue<OptionType>) => {
    const newErrors = { ...errors };
    switch (field) {
      case "name":
        if (!value) newErrors.name = "Name is required";
        else delete newErrors.name;
        break;
      case "email":
        if (!value) newErrors.email = "Email is required";
        else delete newErrors.email;
        break;
      case "dateOfBirth":
        if (!value) newErrors.dateOfBirth = "Date of birth is required";
        else delete newErrors.dateOfBirth;
        break;
      case "phone":
        if (!value) newErrors.phone = "Phone number is required";
        else delete newErrors.phone;
        break;
      case "nationality":
        if (!value) newErrors.nationality = "Nationality is required";
        else delete newErrors.nationality;
        break;
      case "gender":
        if (!value) newErrors.gender = "Gender is required";
        else delete newErrors.gender;
        break;
      default:
        break;
    }
    setErrors(newErrors);
  };

  const handleBlur = (field: string) => {
    switch (field) {
      case "name":
        validateField("name", name);
        break;
      case "email":
        validateField("email", email);
        break;
      case "dateOfBirth":
        validateField("dateOfBirth", dateOfBirth);
        break;
      case "phone":
        validateField("phone", phone);
        break;
      case "nationality":
        validateField("nationality", nationality);
        break;
      case "gender":
        validateField("gender", gender);
        break;
      default:
        break;
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name) newErrors.name = "Name is required";
    if (!email) newErrors.email = "Email is required";
    if (!dateOfBirth) newErrors.dateOfBirth = "Date of birth is required";
    if (!phone) newErrors.phone = "Phone number is required";
    if (!nationality) newErrors.nationality = "Nationality is required";
    if (!gender) newErrors.gender = "Gender is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    field: string,
    value: string | SingleValue<OptionType>
  ) => {
    switch (field) {
      case "name":
        setName(value as string);
        validateField("name", value);
        break;
      case "email":
        setEmail(value as string);
        validateField("email", value);
        break;
      case "dateOfBirth":
        setDateOfBirth(value as string);
        validateField("dateOfBirth", value);
        break;
      case "phone":
        setPhone(value as string);
        validateField("phone", value);
        break;
      case "nationality":
        setNationality(value as SingleValue<OptionType>);
        validateField("nationality", value);
        break;
      case "gender":
        setGender(value as SingleValue<OptionType>);
        validateField("gender", value);
        break;
      default:
        break;
    }
  };

  const handlePhoneChange = (phone: string, country: any) => {
    setPhone(phone);
    setCountryCode(country.countryCode);

    const detectedNationality = nationalities.find(n => n.value === country.countryCode);
    if (detectedNationality) {
      setNationality(detectedNationality);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (validate()) {
      const stepData = {
        name,
        email,
        dateOfBirth,
        phone,
        nationality: nationality?.value || "",
        gender: gender?.value || "",
        languages
      };
      console.log(stepData);
      onSubmit(stepData); // Call onSubmit with the data for Step 1
    }
  };  

  useEffect(() => {
    setSubmitHandler(() => handleSubmit);
  }, [name, email, dateOfBirth, phone, nationality, gender, languages]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <motion.form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl p-8 bg-white rounded-lg s"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-[#FBC02D]">Edit Information</h2>
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-bold text-black">Name</label>
          <motion.input
            type="text"
            id="name"
            className={`mt-1 block w-full px-3 py-2 bg-white border border-[#D1D1D1] rounded-md shadow-sm focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm ${errors.name ? 'border-red-500' : ''}`}
            value={name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-bold text-black">Email</label>
          <motion.input
            type="email"
            id="email"
            className={`mt-1 block w-full px-3 py-2 bg-white border border-[#D1D1D1] rounded-md shadow-sm focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm ${errors.email ? 'border-red-500' : ''}`}
            value={email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="dateOfBirth" className="block text-sm font-bold text-black">Date of Birth</label>
          <motion.input
            type="date"
            id="dateOfBirth"
            className={`mt-1 block w-full px-3 py-2 bg-white border border-[#D1D1D1] rounded-md shadow-sm focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm ${errors.dateOfBirth ? 'border-red-500' : ''}`}
            value={dateOfBirth}
            onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
            onBlur={() => handleBlur("dateOfBirth")}
          />
          {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>}
        </div>
        <div className="mb-4 w-full">
          <label htmlFor="phone" className="block text-sm font-bold text-black">Phone Number</label>
          <PhoneInput
            country={countryCode}
            value={phone}
            onChange={handlePhoneChange}
            onBlur={() => handleBlur("phone")}
            inputClass={`mt-1 w-full py-2 bg-white border border-[#D1D1D1] rounded-md shadow-sm focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm ${errors.phone ? 'border-red-500' : ''}`}
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="nationality" className="block text-sm font-bold text-black">Nationality</label>
          <Select
            options={nationalities}
            value={nationality}
            onChange={(option) => handleInputChange("nationality", option)}
            onBlur={() => handleBlur("nationality")}
            className={`mt-1 ${errors.nationality ? 'border-red-500' : ''}`}
            styles={{
              control: (base) => ({
                ...base,
                borderColor: errors.nationality ? 'red' : '#D1D1D1',
              })
            }}
          />
          {errors.nationality && <p className="text-red-500 text-sm mt-1">{errors.nationality}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="gender" className="block text-sm font-bold text-black">Gender</label>
          <Select
            options={genders}
            value={gender}
            onChange={(option) => handleInputChange("gender", option)}
            onBlur={() => handleBlur("gender")}
            className={`mt-1 ${errors.gender ? 'border-red-500' : ''}`}
            styles={{
              control: (base) => ({
                ...base,
                borderColor: errors.gender ? 'red' : '[#D1D1D1]',
              })
            }}
          />
          {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="languages" className="block text-sm font-bold text-black">Spoken Languages</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              name="language"
              placeholder="Language"
              value={newLanguage.language}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 bg-white border border-[#D1D1D1] rounded-md shadow-sm focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm"
            />
            <Select
              name="level"
              options={languageLevels}
              value={languageLevels.find(
                (level) => level.value === newLanguage.level
              )}
              onChange={handleSelectChange}
              className="mt-1 w-full border-[#D1D1D1] border-1"
              styles={{
                control: (base) => ({
                  ...base,
                })
              }}
            />
            <button
              type="button"
              onClick={handleAddLanguage}
              className="mt-1 px-3 py-2 bg-[#F6B63E] text-black font-medium rounded-md shadow-sm hover:bg-yellow-600 transition-all duration-300"
            >
              Add
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {languages.map((lang, index) => (
              <span
                key={index}
                className="px-2 py-1 text-sm bg-yellow-500 text-black rounded-full"
              >
                {lang.language} - {lang.level}
              </span>
            ))}
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="reading" className="block text-sm font-bold text-black">Reading</label>
          <Select
            name="reading"
            options={languageLevels}
            value={languageLevels.find(
              (level) => level.value === newLanguage.level
            )}
            onChange={handleSelectChange}
            className="mt-1 w-full border-[#D1D1D1] border-1 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500"
            styles={{
              control: (base) => ({
                ...base,
              })
            }}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="writing" className="block text-sm font-bold text-black">Writing</label>
          <Select
            name="writing"
            options={languageLevels}
            value={languageLevels.find(
              (level) => level.value === newLanguage.level
            )}
            onChange={handleSelectChange}
            className="mt-1 w-full border-[#D1D1D1] border-1 focus:outline-none focus:ring-yellow-500 focus:border-yellow-500"
            styles={{
              control: (base) => ({
                ...base,
              })
            }}
          />
        </div>
        <div className="flex justify-start">
          <button
            type="button"
            className="px-4 py-2 bg-[#F6B63E] text-black font-medium rounded-full shadow-sm hover:bg-yellow-600 transition-all duration-300"
          >
            + Add New Education
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default Step1;
