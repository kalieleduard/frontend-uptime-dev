import { useState, useEffect } from "react";
import isEmpty from "lodash/fp/isEmpty";
import TreeCategory from "@rio-cloud/rio-uikit/TreeCategory";
import Tree from "@rio-cloud/rio-uikit/Tree";
import axios from "axios";
import ENDPOINTS from "../../services/endpoints";
import "./styles.scss";

const CATEGORY_FILTER = "filter";
const CATEGORY_TRUCKS = "trucks";

interface IAssetsTreeProps {
  assetIds: string[];
  groupIds: string[];
  setAssetIds: (assetIds: string[]) => void;
  setGroupIds: (groupIds: string[]) => void;
}

interface TruckGroup {
  id: string;
  name: string;
}

interface Truck {
  id: string;
  label: string;
  groupId: string;
}

const AssetTreeSidebar = () => {
  const [trucks, setTrucks] = useState<Truck[]>([]);
  const [truckGroups, setTruckGroups] = useState<TruckGroup[]>([]);
  const [selectedTruckGroupIds, setSelectedTruckGroupIds] = useState<string[]>(
    []
  );
  const [selectedTruckIds, setSelectedTruckIds] = useState<string[]>([]);
  const [expandedTruckGroups, setExpandedTruckGroups] = useState<string[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [showEmptyGroups, setShowEmptyGroups] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGroups = async (query: string, accountId: string) => {
    try {
      const response = await axios.get(
        ENDPOINTS.ASSETS.GROUPS(query, accountId),
        {
          headers: {
            "assets-token":
              process.env.ASSETS_TOKEN ||
              "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpkNjI0MzAwMC1jNWY2LTRmMWEtYjIxOC0yMDk1MjUyZmFmZjEiLCJhenAiOiI5MjRkNDk5ZS01M2E1LTQyYmQtOTBhNy03NDY0YjBlYWQxMWYiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIHVzZXItbWFuYWdlbWVudC5yZWFkIGZlYXR1cmV2b3Rpbmcud3JpdGUgb3BlbmlkIGRyaXZlcnMucmVhZCBwb2lzLnJlYWQgcHJvZmlsZSBtYXAucmVhZCBkcml2aW5nLXRpbWUucmVhZCBmbGVldGFkbWluLnJlYWQgbGl2ZW1vbml0b3IucmVhZCBwaG9uZSBtYXJrZXRwbGFjZS5yZWFkIHRhZ3MucmVhZCBlbWFpbCBnZW9mZW5jZS5yZWFkIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmlhbS5yaW8uY2xvdWQiLCJleHAiOjE3MzQwMzMyNzQsImlhdCI6MTczNDAyOTY3NCwianRpIjoiMjZhYjFkZDEtMDJiOC00YzA0LTlkOWMtZDlhOTNkOGY5ZWY3IiwiY2xpZW50X2lkIjoiOTI0ZDQ5OWUtNTNhNS00MmJkLTkwYTctNzQ2NGIwZWFkMTFmIiwiYWNjb3VudCI6ImVkY2EwOGFiLTg5NzktNDQxZi04YjE2LTE2NjgyZTE4ODAxOSIsInRlbmFudCI6InJpby1icmF6aWwudGVzdCJ9.VoSziSDg__WYxGMy4bt5sATqkuUNx8_HZ7xsTqhj4OyeX2KBxIOYLqUFct_TOwQ6jtDnatNymBfisWf6zKQ9zk-mnMzmAKBtC35zSqYfagKu875mTg1O8OWg8oVs_T1jAXCdxre4OwA40glBIaDOUPTqRa-dm60GqPHHGg6U8ToS-yCjcbNIVbhLlLEpE_wpzEt2lXFl6gfLaA-Jk76nEIJW9BfVYbz4ftQ18YtgzAHoP72tfGpv86GPlcozjVunaxuGXYyfFR6qDJIsapkv5JDZOUrtsggX81-NVQ3THvmhlMjNQoTGnXsNA_aZ8JLEZRk-9To0ToeFPut2XlCNG05OPWnQqEbkjCC208ZaWp-lP32jOsRGdk-KqVz8oafi5DQL3v9VCZjtoBzKMc_Mx6KLg7Q6MvDeA-hEYbHl4HHLpJ2mJZ91ssTQS88hVKP2F51Q5hrwy5XFWSXTqWcyD35iAQzoX3pjkiXd3tFX8i5SUYZNBK1uCWfCF-P9IMdgcIKeEqbZQpnPTKQA3PGV5VV3VZK8Gq14mBJuoyOjC6hQddR-L6Evyk6vNfW2BvZnNZTiZOQuQnWgLC5rnAz06Mz87O43B5d7vd4oheZklunUxbW-_-mV0K89H4R6wfoXM5UMBR0JIFD-Eollaj6bOtqjNVGZ9s-EUMUespv1skw",
          },
        }
      );
      setTruckGroups(response.data);
      console.log("Grupos de assets:", response.data);
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar os grupos de assets:", error);
      throw error;
    }
  };

  const fetchAssets = async (query: string, accountId: string) => {
    try {
      const response = await axios.get(
        ENDPOINTS.ASSETS.ASSETS(query, accountId),
        {
          headers: {
            "assets-token":
              process.env.ASSETS_TOKEN ||
              "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpkNjI0MzAwMC1jNWY2LTRmMWEtYjIxOC0yMDk1MjUyZmFmZjEiLCJhenAiOiI5MjRkNDk5ZS01M2E1LTQyYmQtOTBhNy03NDY0YjBlYWQxMWYiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIHVzZXItbWFuYWdlbWVudC5yZWFkIGZlYXR1cmV2b3Rpbmcud3JpdGUgb3BlbmlkIGRyaXZlcnMucmVhZCBwb2lzLnJlYWQgcHJvZmlsZSBtYXAucmVhZCBkcml2aW5nLXRpbWUucmVhZCBmbGVldGFkbWluLnJlYWQgbGl2ZW1vbml0b3IucmVhZCBwaG9uZSBtYXJrZXRwbGFjZS5yZWFkIHRhZ3MucmVhZCBlbWFpbCBnZW9mZW5jZS5yZWFkIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmlhbS5yaW8uY2xvdWQiLCJleHAiOjE3MzQwMzMyNzQsImlhdCI6MTczNDAyOTY3NCwianRpIjoiMjZhYjFkZDEtMDJiOC00YzA0LTlkOWMtZDlhOTNkOGY5ZWY3IiwiY2xpZW50X2lkIjoiOTI0ZDQ5OWUtNTNhNS00MmJkLTkwYTctNzQ2NGIwZWFkMTFmIiwiYWNjb3VudCI6ImVkY2EwOGFiLTg5NzktNDQxZi04YjE2LTE2NjgyZTE4ODAxOSIsInRlbmFudCI6InJpby1icmF6aWwudGVzdCJ9.VoSziSDg__WYxGMy4bt5sATqkuUNx8_HZ7xsTqhj4OyeX2KBxIOYLqUFct_TOwQ6jtDnatNymBfisWf6zKQ9zk-mnMzmAKBtC35zSqYfagKu875mTg1O8OWg8oVs_T1jAXCdxre4OwA40glBIaDOUPTqRa-dm60GqPHHGg6U8ToS-yCjcbNIVbhLlLEpE_wpzEt2lXFl6gfLaA-Jk76nEIJW9BfVYbz4ftQ18YtgzAHoP72tfGpv86GPlcozjVunaxuGXYyfFR6qDJIsapkv5JDZOUrtsggX81-NVQ3THvmhlMjNQoTGnXsNA_aZ8JLEZRk-9To0ToeFPut2XlCNG05OPWnQqEbkjCC208ZaWp-lP32jOsRGdk-KqVz8oafi5DQL3v9VCZjtoBzKMc_Mx6KLg7Q6MvDeA-hEYbHl4HHLpJ2mJZ91ssTQS88hVKP2F51Q5hrwy5XFWSXTqWcyD35iAQzoX3pjkiXd3tFX8i5SUYZNBK1uCWfCF-P9IMdgcIKeEqbZQpnPTKQA3PGV5VV3VZK8Gq14mBJuoyOjC6hQddR-L6Evyk6vNfW2BvZnNZTiZOQuQnWgLC5rnAz06Mz87O43B5d7vd4oheZklunUxbW-_-mV0K89H4R6wfoXM5UMBR0JIFD-Eollaj6bOtqjNVGZ9s-EUMUespv1skw",
          },
        }
      );
      setTrucks(response.data);
      console.log("Assets:", response.data);
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar os assets:", error);
      throw error;
    }
  };

  useEffect(() => {
    const accountId = "d6243000-c5f6-4f1a-b218-2095252faf1e";
    const query = `?search=${searchValue}`;
    Promise.all([fetchGroups(query, accountId), fetchAssets(query, accountId)])
      .then(() => setLoading(false))
      .catch((error) => setError(error.message));
  }, []);

  // const handleSelectTruck = ({ items, groups }: any) => {
  //   props.setAssetIds(items);
  //   props.setGroupIds(groups);
  // };

  const handleExpandTruckGroups = (newExpandedTruckGroups: string[]) =>
    setExpandedTruckGroups(newExpandedTruckGroups);

  const handleUpdateSearch = (value: string) => setSearchValue(value);

  if (loading) {
    return <div className="loading-indicator">Carregando...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="display-flex flex-wrap gap-25 overflow-auto">
      <div className="w-full">
        <TreeCategory
          key={CATEGORY_FILTER}
          id={CATEGORY_FILTER}
          label="Filter"
          icon="rioglyph-filter"
        />

        <TreeCategory
          key={CATEGORY_TRUCKS}
          id={CATEGORY_TRUCKS}
          label="Assets"
          icon="rioglyph-truck"
          hasSelection={!isEmpty([]) || !isEmpty([])}
        >
          <Tree
            groups={truckGroups}
            items={trucks}
            expandedGroups={expandedTruckGroups}
            onExpandGroupsChange={handleExpandTruckGroups}
            selectedGroups={[]}
            selectedItems={[]}
            onSelectionChange={() => {}}
            searchPlaceholder="Buscar veículo"
            onSearchChange={handleUpdateSearch}
            showEmptyGroups={showEmptyGroups}
          />
        </TreeCategory>
      </div>
    </div>
  );
};

export default AssetTreeSidebar;
