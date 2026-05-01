"use client";
import Card from "@/components/Card";
import HorizontalTab from "@/components/HorizontalTab";
import { API_INSIGHTS_URL } from "@/config";
import { Button, Section, Typography, TextFieldInput } from "@/packages/core";
import { fetcher } from "@/utils";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import TabPanel from "../TabPanel";
import Animation from "@/components/Animation";
import { Controller, useForm } from "react-hook-form";
import MultiSelect from "@/components/MultiSelect";

const DetailTabs = ({ latestThinking }) => {
  const [selectedTab, setSelectedTab] = React.useState([]);
  const [tabs, setTabs] = useState([]);
  const [insightsData, setInsightsData] = useState([]);
  const [originalInsightsData, setOriginalInsightsData] = useState([]);
  const { title } = latestThinking;
  const [showLoader, setShowLoader] = useState(true);
  const [displayData, setDisplayData] = useState(12);
  const filterInsights = (selectedTab) => {
    const filteredData = originalInsightsData?.filter((data) => {
      return data?.category?.some((value) => selectedTab.includes(value));
    });
    setInsightsData(filteredData);
  };

  const [searchFilter, setSearchFilter] = useState("");
  const [topicFilter, setTopicFilter] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState([]);
  const [industriesFilter, setIndustriesFilter] = useState([]);
  const [selectedIndustries, setSelectedIndustries] = useState([]);
  const [contentTypeFilter, setContentTypeFilter] = useState([]);
  const [selectedContentType, setSelectedContentType] = useState([]);
  const fetchData = async () => {
    fetcher({
      request: `${API_INSIGHTS_URL}/blog/wp-json/custom/v1/blog-listing`,
      cache: "no-store",
    }).then((data) => {
      setInsightsData(data?.latestThinkingCards);
      setOriginalInsightsData(data?.latestThinkingCards);
      setTabs(data?.tabs);
      if (data?.tabs) {
        data?.tabs.forEach((element) => {
          const cartList = element.catList;
          const tabTitle = element.tabTitle;
          const updateList = cartList.map((item) => ({
            label: item.name,
            value: item.name,
          }));
          if (tabTitle === "Content type") {
            setContentTypeFilter(updateList);
          } else if (tabTitle === "Industries") {
            setIndustriesFilter(updateList);
          } else if (tabTitle === "Topic") {
            setTopicFilter(updateList);
          }
        });
      }
      setShowLoader(false);
    });
  };
  useEffect(() => {
    fetchData();
  }, []);

  const defaultValues = {
    Topic: [],
    Industries: [],
    ContentType: [],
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

  const onClearAll = () => {
    setSearchFilter("");
    setSelectedTopic([]);
    setSelectedIndustries([]);
    setSelectedContentType([]);
    setInsightsData(originalInsightsData);
  };

  const onFilterData = async () => {
    setShowLoader(true);
    const selectedCategories = [
      ...selectedTopic,
      ...selectedIndustries,
      ...selectedContentType,
    ].map((item) => item.value);

    if (!selectedCategories.length && !searchFilter) {
      setInsightsData(originalInsightsData);
      setShowLoader(false);
      return;
    }

    const filterData = originalInsightsData.filter((data) => {
      const titleMatch =
        !searchFilter ||
        data.title.toLowerCase().includes(searchFilter.toLowerCase());
      const categoryMatch = selectedCategories.length
        ? data.category.some((cat) => selectedCategories.includes(cat))
        : true;
      return titleMatch && categoryMatch;
    });

    setInsightsData(filterData);
    setShowLoader(false);
  };
  return (
    <Section className="overflow-hidden">
      <div className="container">
        {title && (
          <Animation className="mb-4 xl:mb-10 md:mb-6">
            <Typography className="text-black-900" as="h3" size={54}>
              {title}
            </Typography>
          </Animation>
        )}

        {showLoader && (
          <div className="flex justify-center text-center py-15">
            <div className="loader" />
          </div>
        )}
        {Boolean(tabs?.length) && (
          <div className="my-10 z-[2]">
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
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(value);
                        setSearchFilter(value);
                      }}
                      className="w-full"
                    />
                  )}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 ">
                <Controller
                  name="offerings"
                  control={control}
                  render={({ field }) => (
                    <MultiSelect
                      {...field}
                      defaultValue
                      options={topicFilter}
                      placeholder="Topic"
                      isMulti
                      onChange={(value) => setSelectedTopic(value)}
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
                      options={industriesFilter}
                      placeholder="Industries"
                      isMulti
                      onChange={(value) => setSelectedIndustries(value)}
                    />
                  )}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <div className="mb-6">
                  <Controller
                    name="offerings"
                    control={control}
                    render={({ field }) => (
                      <MultiSelect
                        {...field}
                        defaultValue
                        options={contentTypeFilter}
                        placeholder="Content Type"
                        isMulti
                        onChange={(value) => setSelectedContentType(value)}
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
                }}
              />
              <Button
                label="Show Results"
                size="medium"
                intent="primaryFillWhite"
                onClick={() => onFilterData()}
              />
            </div>
          </div>
        )}
        {Boolean(insightsData?.length) ? (
          <div className="flex flex-wrap">
            {insightsData
              .slice(0, displayData)
              ?.map(({ subTitle, title, img, imgAlt, path }, index) => (
                <Animation
                  data-aos="fade-up"
                  data-aos-duration="500"
                  className="w-full h-full md:pr-8 md:mb-8 md:w-4/12"
                  key={title}>
                  <Link href={`${path}`} target="_blank">
                    <Card
                      className={`group rounded-[8px] overflow-hidden`}
                      img={img}
                      imgWrapperClass="w-full h-[150px] md:h-[200px] xl:h-[300px] relative rounded-[8px]"
                      imgAlt={imgAlt || "thinking"}>
                      <div className="mt-4">
                        {subTitle && (
                          <Typography
                            size={18}
                            className="mb-2 transition-colors duration-300 text-black-600 xl:mb-3 line-clamp-1 group-hover:text-indigo-900">
                            {subTitle}
                          </Typography>
                        )}
                        {title && (
                          <Typography
                            size={22}
                            className="mb-2 text-black-900 xl:mb-5 line-clamp-2">
                            {title}
                          </Typography>
                        )}
                      </div>
                    </Card>
                  </Link>
                </Animation>
              ))}
            {insightsData?.length >= displayData ? (
              <div className="flex justify-center w-full text-center">
                <Button
                  label="Load more"
                  onClick={() => setDisplayData(displayData + 6)}
                  className="w-fit"
                  size="medium"
                  intent="blackFill"
                />
              </div>
            ) : null}
          </div>
        ) : (
          <div className="col-span-12 text-center">
            <Typography size={30} className="text-black-900">
              No data found
            </Typography>
          </div>
        )}
      </div>
    </Section>
  );
};

export default DetailTabs;
