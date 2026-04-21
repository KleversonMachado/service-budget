import { TextLabel } from "@/components/TextLabel";
import { Colors } from "@/types/colors";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  Copy,
  CreditCard,
  Edit,
  FileText,
  Share2,
  Store,
  Trash,
} from "lucide-react-native";
import { Alert, ScrollView, TouchableOpacity, View } from "react-native";
import { BudgetStyle } from "./style";
import { StatusBadge } from "@/components/StatusBadge";
import { Status } from "@/types/status";
import { Button } from "@/components/Button";
import { Table } from "@/components/Table";
import { formatCurrency, formatDate } from "@/utils/formatter";
import { ServiceItem } from "@/components/ServiceItem";
import { itemsStorage, ItemStorage } from "@/storage/itemsStorage";
import Clipboard from "@react-native-clipboard/clipboard";

export function Budget({ route }: { route: any }) {
  const navigation = useNavigation();
  const [item, setItem] = useState<ItemStorage | null>(null);

  function handleDelete() {
    Alert.alert(
      "Confirmação",
      "Você tem certeza que deseja excluir este orçamento?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await itemsStorage.remove(route.params.id);
              navigation.goBack();
              Alert.alert("Sucesso", "O orçamento foi excluído com sucesso.");
            } catch (error) {
              Alert.alert("Erro", "Não foi possível excluir o orçamento.");
            }
          },
        },
      ],
    );
  }

  async function handleDuplicate() {
    await itemsStorage.duplicate(route.params.id);
    Alert.alert("Sucesso", "O orçamento foi duplicado com sucesso.");
  }

  function handleNavigateToEdit() {
    navigation.navigate("editBudget", { id: route.params.id });
  }

  useEffect(() => {
    itemsStorage.getById(route.params.id).then(setItem);
  }, [route.params.id]);

  const { totalValue, discountAmount } = useMemo(() => {
    if (!item) return { discountAmount: 0 };
    const totalValue =
      (item.value * 100) / (100 - (item.discountPercentage || 0));
    const sub =
      item.services?.reduce(
        (acc, service) => acc + service.value * service.quantity,
        0,
      ) || 0;
    const disc = (item.discountPercentage || 0) / 100;
    return {
      totalValue,
      discountAmount: disc * sub,
    };
  }, [item]);

  return (
    <View style={BudgetStyle.container}>
      <View style={BudgetStyle.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color={Colors.GRAY_600} />
        </TouchableOpacity>
        <TextLabel type="titleSm" color={Colors.GRAY_700}>
          Orçamento #{route.params.id}
        </TextLabel>
        <StatusBadge
          status={item?.status || Status.DRAFT}
          style={{ marginLeft: "auto" }}
        />
      </View>

      <View style={BudgetStyle.line} />

      <ScrollView style={BudgetStyle.scrollable}>
        <View style={BudgetStyle.tablesWrapper}>
          <Table title={item?.title || "..."} icon={<Store />} card>
            <View style={{ marginBottom: 8 }}>
              <TextLabel type="textXs" color={Colors.GRAY_600}>
                Cliente
              </TextLabel>
              <TextLabel type="textSm" color={Colors.GRAY_700}>
                {item?.client || "..."}
              </TextLabel>
            </View>
            <View style={{ flexDirection: "row", gap: 12 }}>
              <View style={{ width: "50%" }}>
                <TextLabel type="textXs" color={Colors.GRAY_600}>
                  Criado em
                </TextLabel>
                <TextLabel type="textSm" color={Colors.GRAY_700}>
                  {formatDate(item?.creationDate || "...")}
                </TextLabel>
              </View>
              <View>
                <TextLabel type="textXs" color={Colors.GRAY_600}>
                  Atualizado em
                </TextLabel>
                <TextLabel type="textSm" color={Colors.GRAY_700}>
                  {formatDate(item?.lastUpdateDate || "...")}
                </TextLabel>
              </View>
            </View>
          </Table>
          <Table title="Serviços inclusos" icon={<FileText />}>
            <View style={BudgetStyle.serviceTableWrapper}>
              {item?.services?.map((service) => (
                <ServiceItem
                  key={service.id}
                  title={service.title}
                  description={service.description}
                  value={service.value}
                  quantity={service.quantity}
                />
              ))}
              {!item?.services?.length && (
                <TextLabel type="textSm" color={Colors.GRAY_600}>
                  Nenhum serviço cadastrado.
                </TextLabel>
              )}
            </View>
          </Table>

          <View style={BudgetStyle.totalContainer}>
            <View style={BudgetStyle.totalIcon}>
              <CreditCard size={20} color={Colors.PURPLE_BASE} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={BudgetStyle.rowAndBetween}>
                <TextLabel type="textSm" color={Colors.GRAY_600}>
                  Subtotal
                </TextLabel>
                <TextLabel type="titleXs" color={Colors.GRAY_600} striked>
                  R$ {formatCurrency(totalValue || 0)}
                </TextLabel>
              </View>
              <View style={BudgetStyle.rowAndBetween}>
                <View style={{ flexDirection: "row", gap: 8 }}>
                  <TextLabel type="textSm" color={Colors.GRAY_600}>
                    Desconto
                  </TextLabel>
                  <View style={BudgetStyle.badgeDiscount}>
                    <TextLabel type="titleXs" color={Colors.SUCCESS_DARK}>
                      {item?.discountPercentage}% off
                    </TextLabel>
                  </View>
                </View>
                <TextLabel type="titleXs" color={Colors.SUCCESS_DARK}>
                  - R$ {formatCurrency(discountAmount)}
                </TextLabel>
              </View>
              <View style={[BudgetStyle.rowAndBetween, BudgetStyle.totalInfo]}>
                <TextLabel type="titleSm" color={Colors.GRAY_700}>
                  Investimento total
                </TextLabel>
                <View style={BudgetStyle.totalPriceInfo}>
                  <TextLabel type="textXs" color={Colors.GRAY_700}>
                    R$
                  </TextLabel>
                  <TextLabel type="titleLg" color={Colors.GRAY_700}>
                    {formatCurrency(item?.value || 0)}
                  </TextLabel>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={BudgetStyle.line} />
      <View style={BudgetStyle.footer}>
        <View style={BudgetStyle.footerLeftActions}>
          <Button
            title=""
            type="delete"
            icon={<Trash size={24} />}
            onPress={handleDelete}
          />
          <Button
            title=""
            type="secondary"
            icon={<Copy size={24} />}
            onPress={handleDuplicate}
          />
          <Button
            title=""
            type="secondary"
            icon={<Edit size={24} />}
            onPress={handleNavigateToEdit}
          />
        </View>
        <Button
          title="Compartilhar"
          type="primary"
          icon={<Share2 size={24} />}
        />
      </View>
    </View>
  );
}
