"use client";

import React from "react";
import { useForm } from "react-hook-form";
import cn from "classnames";
import styles from "./styles.module.css";

type TranslationFormData = {
  phrase: string;
  translate: string;
};

export type TranslationFormProps = {
  onSubmit?: (data: TranslationFormData) => void;
};

export const TranslationForm: React.FC<TranslationFormProps> = ({
  onSubmit,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TranslationFormData>();

  const onFormSubmit = (data: TranslationFormData) => {
    console.log("Form submitted with data:", data);
    onSubmit?.(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className={cn("w-full", styles.form)}
    >
      <div className="mb-4">
        <label
          htmlFor="phrase"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          Phrase
        </label>
        <input
          {...register("phrase", { required: "Phrase is required" })}
          type="text"
          id="phrase"
          className={cn(
            "w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white",
            {
              "border-red-500 focus:ring-red-500 focus:border-red-500":
                errors.phrase,
            }
          )}
          placeholder="Enter phrase to translate"
        />
        {errors.phrase && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.phrase.message}
          </p>
        )}
      </div>

      <div className="mb-6">
        <label
          htmlFor="translate"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          Translate
        </label>
        <input
          {...register("translate", { required: "Translation is required" })}
          type="text"
          id="translate"
          className={cn(
            "w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white",
            {
              "border-red-500 focus:ring-red-500 focus:border-red-500":
                errors.translate,
            }
          )}
          placeholder="Enter translation"
        />
        {errors.translate && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.translate.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Add
      </button>
    </form>
  );
};
