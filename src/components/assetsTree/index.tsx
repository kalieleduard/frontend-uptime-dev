import { useState } from "react";
import isObject from "lodash/fp/isObject";
import random from "lodash/fp/random";
import isEmpty from "lodash/fp/isEmpty";
import getOr from "lodash/fp/getOr";
import { faker } from "@faker-js/faker";

import AssetTree from "@rio-cloud/rio-uikit/AssetTree";
import TreeCategory from "@rio-cloud/rio-uikit/TreeCategory";
import Tree from "@rio-cloud/rio-uikit/Tree";
import TreeSearch from "@rio-cloud/rio-uikit/TreeSearch";
import TreeSummary from "@rio-cloud/rio-uikit/TreeSummary";
import TreeOption from "@rio-cloud/rio-uikit/TreeOption";
import Button from "@rio-cloud/rio-uikit/Button";

const CATEGORY_FILTER = "filter";
const CATEGORY_TRUCKS = "trucks";
const CATEGORY_DRIVER = "driver";
const CATEGORY_LOREM = "lorem";

const randomDrivers = Array.from({ length: 200 }, (_, index) => ({
  id: `74e8eb86-18a1-4abe-90cb-aeee7909f85${index}`,
  name: {
    firstName: faker.internet.userName(),
    lastName: faker.name.firstName(),
  },
  type: "driver",
}));

const getTruckGroups = (): any[] => [
  {
    id: "truck-6ba7c2ec-8bd4-4470-98a4-313c9d33e8d5",
    name: "Truck Group North",
  },
  {
    id: "truck-b40aabcf-01f8-4be2-bc3d-9157cbdb395f",
    name: "Truck Group East",
  },
  {
    id: "truck-722a5f86-eb6c-46cf-83da-3f8dbfbcca5e",
    name: "Truck Group South",
  },
  {
    id: "truck-0250a8aa-721e-40b4-b1ea-7908acddfdf4",
    name: "Truck Group West",
    className: "foobar",
  },
  {
    id: "unassigned",
    name: "Ungrouped",
    position: "last",
  },
];

const trailerGroups: any[] = [
  {
    id: "6ba7c2ec-8bd4-4470-98a4-313c9d33e8d5",
    name: "Trailer Group",
  },
];

const trailer: any[] = [
  {
    id: "110191ac-d06d-4567-b13a-7b7fd85d9731",
    name: "Trailer 03",
    type: "trailer",
    groupIds: ["unassigned"],
  },
  {
    id: "110191ac-d06d-4567-b13a-7b7fd85d9740",
    name: "Trailer 04",
    type: "trailer",
    groupIds: ["unassigned"],
  },
  {
    id: "16807251-95d2-4d73-afd0-4fbd0eadebf4",
    name: "Trailer 01",
    type: "trailer",
    groupIds: ["6ba7c2ec-8bd4-4470-98a4-313c9d33e8d5"],
  },
  {
    id: "16807251-95d2-4d73-afd0-4fbd0eadebf6",
    name: "Trailer 02",
    type: "trailer",
    groupIds: ["6ba7c2ec-8bd4-4470-98a4-313c9d33e8d5"],
  },
];

const getTrucks = (namePrefix = "Vehicle-"): any[] => {
  const groups = getTruckGroups();
  const randomTrucks = Array.from({ length: random(100, 200) }, (_, index) => ({
    id: `010191ac-d06d-4567-b13a-7b7fd85d97${index}`,
    name: `${namePrefix}${random(1000, 9999)}`,
    info: `M-AN 1${String(index).padStart(3, "0")}`,
    type: "truck",
    // groupIds: [faker.helpers.arrayElement(groups).id],
  }));
  return [...randomTrucks, ...trailer];
};

const truckGroupsWithEmptyGroup: any[] = [
  ...getTruckGroups(),
  {
    id: "0350a8aa-721e-40b4-b1ea-7908acddfdf4",
    name: "My Empty Group",
    disabled: true,
  },
  {
    id: "truck-0250a8aa-721e-40b4-b1ea-7908acddfdf1",
    name: "Truck Group West 2",
  },
  {
    id: "truck-0250a8aa-721e-40b4-b1ea-7908acddfdf2",
    name: "Truck Group West 3",
  },
  ...trailerGroups,
];

const defaultExpandedTruckGroups: string[] = [
  "6ba7c2ec-8bd4-4470-98a4-313c9d33e8d5",
];

const AssetTreeExample = () => {
  const [trucks, setTrucks] = useState<any[]>(getTrucks());
  const [truckGroups, setTruckGroups] = useState<any[]>(
    truckGroupsWithEmptyGroup
  );
  const [selectedTruckGroupIds, setSelectedTruckGroupIds] = useState<string[]>(
    []
  );
  const [selectedTruckIds, setSelectedTruckIds] = useState<string[]>([]);
  const [selectedDrivers, setSelectedDrivers] = useState<string[]>([]);
  const [expandedTruckGroups, setExpandedTruckGroups] = useState(
    defaultExpandedTruckGroups
  );
  const [currentCategoryId, setCurrentCategoryId] = useState(CATEGORY_TRUCKS);
  const [isTreeOpen, setIsTreeOpen] = useState(true);
  const [searchValue, setSearchValue] = useState("");
  const [showEmptyGroups, setShowEmptyGroups] = useState(false);
  const [showAssetGroups, setShowAssetGroups] = useState(true);

  const handleSelectTruck = ({ items, groups }: any) => {
    setSelectedTruckIds(items);
    setSelectedTruckGroupIds(groups);
  };

  const handleExpandTruckGroups = (newExpandedTruckGroups: string[]) =>
    setExpandedTruckGroups(newExpandedTruckGroups);

  const handleSelectDriver = ({ items }: any) => setSelectedDrivers(items);
  const handleChangeCategories = (categoryId: string) =>
    setCurrentCategoryId(categoryId);
  const handleUpdateSearch = (value: string) => setSearchValue(value);
  const handleToggleTree = (toggle: boolean) => setIsTreeOpen(toggle);
  const handleToggleEmptyGroups = () => setShowEmptyGroups(!showEmptyGroups);
  const handleToggleAssetGroups = () => setShowAssetGroups(!showAssetGroups);

  const renderSelectedItemsOfList = (
    selectedItemIds: string[],
    list: any[] | any[]
  ) => {
    return selectedItemIds.map((selectedItemId) => {
      const result = list.find((listItem) => listItem.id === selectedItemId);
      if (result) {
        const name = isObject(result.name)
          ? `${(result.name as any).firstName} ${(result.name as any).lastName}`
          : result.name;
        return <li key={selectedItemId}>{name}</li>;
      }
    });
  };

  // Custom filter function for driver as for this we showcase the usage of a custom search component
  const filteredDrivers = randomDrivers.filter((driver) =>
    `${getOr("", "name.firstName", driver)} ${getOr(
      "",
      "name.lastName",
      driver
    )}`.includes(searchValue)
  );

  return (
    <div className="display-flex flex-wrap gap-25 overflow-auto">
      <div>
        <TreeCategory
          key={CATEGORY_FILTER}
          id={CATEGORY_FILTER}
          label="Filter"
          icon="rioglyph-filter"
        >
          {" "}
        </TreeCategory>

        <TreeCategory
          key={CATEGORY_TRUCKS}
          id={CATEGORY_TRUCKS}
          label="Assets"
          icon="rioglyph-truck"
          hasSelection={
            !isEmpty(selectedTruckIds) || !isEmpty(selectedTruckGroupIds)
          }
        >
          <Tree
            groups={showAssetGroups ? truckGroups : []}
            items={trucks}
            expandedGroups={expandedTruckGroups}
            onExpandGroupsChange={handleExpandTruckGroups}
            selectedGroups={selectedTruckGroupIds}
            selectedItems={selectedTruckIds}
            onSelectionChange={handleSelectTruck}
            searchPlaceholder="Buscar veículo"
            onSearchChange={handleUpdateSearch}
            showEmptyGroups={showEmptyGroups}
            treeOptionsTooltip="Vehicle tree options"
            treeOptions={[
              <TreeOption
                key="emptyGroupsToggle"
                label="Show empty groups"
                isChecked={showEmptyGroups}
                onChange={handleToggleEmptyGroups}
              />,
              <TreeOption
                key="assetGroupsToggle"
                label="Show groups"
                isChecked={showAssetGroups}
                onChange={handleToggleAssetGroups}
              />,
            ]}
          />
        </TreeCategory>
      </div>
    </div>
  );
};

export default AssetTreeExample;
