import { Alert, FlatList, View } from "react-native";

import { HomeStyle } from "./style";
import { TextLabel } from "@/components/TextLabel";
import { Colors } from "@/types/colors";
import { Button } from "@/components/Button";
import { Check, Plus, Search, SlidersHorizontal } from "lucide-react-native";
import { TextInputComponent } from "@/components/TextInputComponent";
import { Item } from "@/components/Item";
import { Status } from "@/types/status";
import { useEffect, useState, useCallback, useMemo } from "react";
import { CustomBottomSheet } from "@/components/CustomBottomSheet";
import { Checkbox } from "@/components/Checkbox";
import { StatusBadge } from "@/components/StatusBadge";
import { RadioButton } from "@/components/Radio";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { itemsStorage, ItemStorage } from "@/storage/itemsStorage";

interface FilterProps {
  search: string;
  status: Status[];
  order: "Mais recente" | "Mais antigo" | "Maior valor" | "Menor valor";
}

export function Home({ route }: { route: any }) {
  const [data, setData] = useState<ItemStorage[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [filter, setFilter] = useState<FilterProps>({
    search: "",
    status: [],
    order: "Mais recente",
  });
  const [isVisible, setIsVisible] = useState(false);

  const [selectedStatuses, setSelectedStatuses] = useState<Status[]>([]);
  const [order, setOrder] = useState<FilterProps["order"]>("Mais recente");

  const navigation = useNavigation();

  function handleSearch(text: string) {
    setFilter((prev) => ({ ...prev, search: text }));
  }

  function toggleStatus(status: Status) {
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status],
    );
  }

  function applyFilters() {
    setFilter((prev) => ({
      ...prev,
      status: selectedStatuses,
      order,
    }));
    setIsVisible(false);
  }

  function resetFilters() {
    setSelectedStatuses([]);
    setFilter({ search: "", status: [], order: "Mais recente" });
    setOrder("Mais recente");
    setIsVisible(false);
  }

  async function itemsFilter(filterProps: FilterProps) {
    try {
      const response = await itemsStorage.get(
        filterProps.search,
        filterProps.status,
        filterProps.order,
      );

      setData(response);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível filtrar os itens.");
    }
  }

  useEffect(() => {
    itemsFilter(filter);
  }, [filter, refreshKey]);

  useEffect(() => {
    if (route.params?.refresh) {
      setRefreshKey((prev) => prev + 1);
    }
  }, [route.params?.refresh]);

  const itemsDraft = useMemo(() => {
    return data.filter((item) => item.status === Status.DRAFT);
  }, [data]);

  useFocusEffect(
    useCallback(() => {
      console.log("Home screen focused, refreshing data");
      setRefreshKey((prev) => prev + 1);
    }, []),
  );

  return (
    <View style={HomeStyle.container}>
      <View style={HomeStyle.header}>
        <View>
          <TextLabel type="titleLg" color={Colors.PURPLE_BASE}>
            Orçamentos
          </TextLabel>
          <TextLabel type="textSm" color={Colors.GRAY_500}>
            Você tem {itemsDraft.length} item
            {itemsDraft.length > 1 ? "s" : ""} em rascunho
          </TextLabel>
        </View>
        <Button
          title="Novo"
          icon={<Plus size={16} color="#fff" />}
          onPress={() => navigation.navigate("createBudget")}
        />
      </View>
      <View style={HomeStyle.line} />

      <CustomBottomSheet
        isVisible={isVisible}
        title="Filtrar e ordenar"
        onClose={() => setIsVisible(false)}
      >
        <TextLabel type="textXs" color={Colors.GRAY_500}>
          Status
        </TextLabel>

        <View style={HomeStyle.filterStatusCheckboxes}>
          <Checkbox
            checked={selectedStatuses.includes(Status.DRAFT)}
            onPress={() => toggleStatus(Status.DRAFT)}
          >
            <StatusBadge status={Status.DRAFT} />
          </Checkbox>
          <Checkbox
            checked={selectedStatuses.includes(Status.SENT)}
            onPress={() => toggleStatus(Status.SENT)}
          >
            <StatusBadge status={Status.SENT} />
          </Checkbox>
          <Checkbox
            checked={selectedStatuses.includes(Status.APPROVED)}
            onPress={() => toggleStatus(Status.APPROVED)}
          >
            <StatusBadge status={Status.APPROVED} />
          </Checkbox>
          <Checkbox
            checked={selectedStatuses.includes(Status.DENIED)}
            onPress={() => toggleStatus(Status.DENIED)}
          >
            <StatusBadge status={Status.DENIED} />
          </Checkbox>
        </View>

        <TextLabel type="textXs" color={Colors.GRAY_500}>
          Ordenação
        </TextLabel>

        <View style={HomeStyle.radioFilters}>
          <RadioButton
            selected={order === "Mais recente"}
            onPress={() => setOrder("Mais recente")}
          >
            <TextLabel type="textMd">Mais recente</TextLabel>
          </RadioButton>

          <RadioButton
            selected={order === "Mais antigo"}
            onPress={() => setOrder("Mais antigo")}
          >
            <TextLabel type="textMd">Mais antigo</TextLabel>
          </RadioButton>

          <RadioButton
            selected={order === "Maior valor"}
            onPress={() => setOrder("Maior valor")}
          >
            <TextLabel type="textMd">Maior valor</TextLabel>
          </RadioButton>

          <RadioButton
            selected={order === "Menor valor"}
            onPress={() => setOrder("Menor valor")}
          >
            <TextLabel type="textMd">Menor valor</TextLabel>
          </RadioButton>
        </View>

        <View style={HomeStyle.line} />

        <View style={HomeStyle.filterActions}>
          <Button
            type="secondary"
            title="Resetar filtros"
            onPress={resetFilters}
          />
          <Button
            title="Aplicar"
            icon={<Check size={24} />}
            onPress={applyFilters}
          />
        </View>
      </CustomBottomSheet>

      <View style={HomeStyle.searchContainer}>
        <TextInputComponent
          placeholder="Título ou cliente"
          icon={<Search color={Colors.GRAY_600} size={20} />}
          fullSize
          value={filter.search}
          onChangeText={handleSearch}
        />
        <Button
          title=""
          type="secondary"
          icon={<SlidersHorizontal size={24} />}
          onPress={() => {
            setSelectedStatuses(filter.status);
            setIsVisible((prev) => !prev);
          }}
        />
      </View>
      <FlatList
        data={data}
        contentContainerStyle={[
          HomeStyle.itemsContainer,
          { paddingBottom: 80 },
        ]}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Item
            title={item.title}
            description={item.services?.[0]?.description}
            value={item.value}
            status={item.status}
            onPress={() => navigation.navigate("budget", { id: item.id })}
          />
        )}
      />
    </View>
  );
}
