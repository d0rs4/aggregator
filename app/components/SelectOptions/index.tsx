import React from "react";
import { SelectChangeEvent } from "@/app/types/type";

interface SelectOptionsProps {
  handleParameterSelect: (
    selectedFilterParameter: string,
    event: SelectChangeEvent,
  ) => void;
  selectedFilterParameter: string;
  filterParameter: Array<{ id: string; [key: string]: string }>;
  parameter: string;
}
export const SelectOptions: React.FC<SelectOptionsProps> = ({
  handleParameterSelect,
  selectedFilterParameter,
  filterParameter,
  parameter,
}) => {
  return (
    <>
      <select
        className="p-2 border border-gray-300 rounded focus:outline-none w-full"
        onChange={(event: SelectChangeEvent) =>
          handleParameterSelect(selectedFilterParameter, event)
        }
      >
        {filterParameter.map((item: { id: string; [key: string]: string }) => (
          <option key={item.id} value={item.id}>
            {item[parameter]}
          </option>
        ))}
      </select>
    </>
  );
};
