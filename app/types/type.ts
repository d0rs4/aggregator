import React from "react";

type FormEvent = React.FormEvent<HTMLFormElement>;
type MouseEvent = React.MouseEvent<HTMLButtonElement>;
type InputChangeEvent = React.ChangeEvent<HTMLInputElement>;
type SelectChangeEvent = React.ChangeEvent<HTMLSelectElement>;

// types.ts

export interface JobCategory {
  id: string;
  jobCategory: string;
  createDate: Date;
  updateDate: Date;
  jobs: Job[];
}

export interface ContractType {
  id: string;
  contract: string;
  createDate: Date;
  updateDate: Date;
  jobs: Job[];
}

export interface Province {
  id: string;
  province: string;
  createDate: Date;
  updateDate: Date;
  jobs: Job[];
}

export interface Salary {
  id: string;
  salary: string;
  createDate: Date;
  updateDate: Date;
  jobs: Job[];
}

export interface LocationType {
  id: string;
  location: string;
  createDate: Date;
  updateDate: Date;
  jobs: Job[];
}

export interface Job {
  id: string;
  jobTitle: string;
  companyName: string;
  description: string;
  link: string;
  createDate: Date;
  updateDate: Date;
  jobcategories: JobCategory;
  jobcategoriesId: string;
  contractTypes: ContractType;
  contractTypesId: string;
  provinces: Province;
  provincesId: string;
  salaries: Salary;
  salariesId: string;
  locationTypes: LocationType;
  locationTypesId: string;
  noExperienceRequired: boolean;
}

export type { FormEvent, MouseEvent, InputChangeEvent, SelectChangeEvent };
