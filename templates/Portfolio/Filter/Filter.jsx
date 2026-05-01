"use client";
import MultiSelect from "@/components/MultiSelect";
import { Button, TextFieldInput } from "@/packages/core";
import { Controller, useForm } from "react-hook-form";

function Filter({ onClearAll, filter, setFilter, filterExecution, filterTab }) {
  const { offeringsList, industryList } = filterTab ?? {};

  const defaultValues = {
    offerings: [],
    industry: [],
    search: "",
  };
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    register,
    formState: { errors },
  } = useForm({
    defaultValues,
  });

  const onSubmit = async (data) => {
    setFilter(data);
    filterExecution(data);
  };
  return (
    <div className="my-10 z-[2]">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-6 lg:col-span-4 ">
            <Controller
              name="search"
              control={control}
              render={({ field }) => (
                <TextFieldInput
                  id="search"
                  size="medium"
                  intent="primary"
                  labelClass="text-white"
                  placeholder="Search"
                  className="w-full"
                  {...field}
                />
              )}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Controller
              name="offerings"
              control={control}
              render={({ field }) => (
                <MultiSelect
                  {...field}
                  defaultValue
                  options={offeringsList}
                  placeholder="Offerings"
                  isMulti
                  onChange={(value) => setValue("offerings", value)}
                />
              )}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <div className="mb-6">
              <Controller
                name="industry"
                control={control}
                render={({ field }) => (
                  <MultiSelect
                    {...field}
                    defaultValue
                    options={industryList}
                    placeholder="Industry"
                    isMulti
                    onChange={(value) => setValue("industry", value)}
                  />
                )}
              />
            </div>
          </div>
        </div>
        <div className="pb-6 mt-0 mb-10 text-right border-b border-grey-500">
          <Button
            label="Clear all"
            className="mr-2 border-0 w-fit hover:bg-transparent focus:bg-transparent"
            size="medium"
            intent="blackOutline"
            onClick={() => {
              onClearAll();
              reset();
            }}
          />
          <Button
            label="Show Results"
            size="medium"
            intent="primaryFillWhite"
            type="submit"
          />
        </div>
      </form>
    </div>
  );
}

export default Filter;
