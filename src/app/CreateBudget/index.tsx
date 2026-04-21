import { TextLabel } from "@/components/TextLabel";
import { Alert, ScrollView, TouchableOpacity, View } from "react-native";
import { CreateBudgetStyle } from "./style";
import { Colors } from "@/types/colors";
import {
  Check,
  ChevronLeft,
  CreditCard,
  FileText,
  Minus,
  Plus,
  Store,
  Tag,
  Trash,
} from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { Table } from "@/components/Table";
import { TextInputComponent } from "@/components/TextInputComponent";
import { StatusBadge } from "@/components/StatusBadge";
import { Status } from "@/types/status";
import { useState, useMemo } from "react";
import { RadioButton } from "@/components/Radio";
import { ServiceItem } from "@/components/ServiceItem";
import { Button } from "@/components/Button";
import { formatCurrency, formatOnlyNumbers } from "@/utils/formatter";
import { CustomBottomSheet } from "@/components/CustomBottomSheet";
import { itemsStorage, ServicesType } from "@/storage/itemsStorage";

export function CreateBudget() {
  const navigation = useNavigation();

  const [order, setOrder] = useState(Status.DRAFT);
  const [isVisible, setIsVisible] = useState(false);

  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");

  const [serviceTitle, setServiceTitle] = useState("");
  const [serviceDescription, setServiceDescription] = useState("");
  const [serviceValue, setServiceValue] = useState(0);
  const [serviceQuantity, setServiceQuantity] = useState(1);
  const [serviceValueFormatted, setServiceValueFormatted] = useState("");

  const [services, setServices] = useState<ServicesType[]>([]);

  const [discount, setDiscount] = useState(0);

  const { totalQuantity, subtotal, discountAmount, totalWithDiscount } =
    useMemo(() => {
      const quantity = services.reduce(
        (acc, service) => acc + service.quantity,
        0,
      );
      const sub = services.reduce(
        (acc, service) => acc + service.value * service.quantity,
        0,
      );
      const disc = (discount / 100) * sub;
      return {
        totalQuantity: quantity,
        subtotal: sub,
        discountAmount: disc,
        totalWithDiscount: sub - disc,
      };
    }, [services, discount]);

  function handleChangeText(text: string) {
    const formatted = formatOnlyNumbers(text);
    setServiceValueFormatted(formatted);
    const numeric = (parseInt(text.replace(/\D/g, "")) || 0) / 100;
    setServiceValue(numeric);
  }

  function handleServiceValueChange(text: any) {
    handleChangeText(
      typeof text === "string" ? text : text.nativeEvent?.text || "",
    );
  }

  function handleAddQuantity() {
    if (serviceQuantity >= 99) {
      return;
    }

    setServiceQuantity((prev) => prev + 1);
  }

  function handleRemoveQuantity() {
    if (serviceQuantity <= 1) {
      return;
    }

    setServiceQuantity((prev) => prev - 1);
  }

  function handleTitleChange(text: string) {
    setTitle(text);
  }

  function handleClientChange(text: string) {
    setClient(text);
  }

  function handleAddBudget() {
    itemsStorage.add({
      id: Date.now(),
      title: title,
      value: totalWithDiscount,
      status: order,
      client: client,
      services: services,
      discountPercentage: discount,
      creationDate: new Date().toLocaleDateString(),
      lastUpdateDate: new Date().toLocaleDateString(),
    });

    setIsVisible(false);
    navigation.goBack();
    Alert.alert("Sucesso", "O orçamento foi salvo com sucesso.");
  }

  function handleChangeDiscount(text: string) {
    setDiscount(parseInt(text, 10) || 0);
  }

  function handleAddService() {
    setServices((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: serviceTitle,
        description: serviceDescription,
        value: serviceValue,
        quantity: serviceQuantity,
      },
    ]);

    setIsVisible((prev) => !prev);
    setServiceTitle("");
    setServiceDescription("");
    setServiceValue(0);
    setServiceValueFormatted("");
    setServiceQuantity(1);

    Alert.alert("Sucesso", "Serviço foi adicionado com sucesso.");
  }

  return (
    <View style={CreateBudgetStyle.container}>
      <ScrollView style={CreateBudgetStyle.scrollable}>
        <View style={CreateBudgetStyle.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ChevronLeft size={24} color={Colors.GRAY_600} />
          </TouchableOpacity>
          <TextLabel type="titleSm" color={Colors.GRAY_700}>
            Orçamento
          </TextLabel>
        </View>
        <View style={CreateBudgetStyle.line} />
        <View style={CreateBudgetStyle.tableSection}>
          <Table title="Informações gerais" icon={<Store />}>
            <View style={CreateBudgetStyle.textInfo}>
              <TextInputComponent
                placeholder="Título"
                value={title}
                onChangeText={handleTitleChange}
              />
              <TextInputComponent
                placeholder="Cliente"
                value={client}
                onChangeText={handleClientChange}
              />
            </View>
          </Table>
          <Table title="Status" icon={<Tag />}>
            <View>
              <View style={CreateBudgetStyle.radioFilters}>
                <RadioButton
                  style={{ width: "48%" }}
                  selected={order === Status.DRAFT}
                  onPress={() => setOrder(Status.DRAFT)}
                >
                  <StatusBadge status={Status.DRAFT} />
                </RadioButton>

                <RadioButton
                  style={{ width: "48%" }}
                  selected={order === Status.APPROVED}
                  onPress={() => setOrder(Status.APPROVED)}
                >
                  <StatusBadge status={Status.APPROVED} />
                </RadioButton>

                <RadioButton
                  style={{ width: "48%" }}
                  selected={order === Status.SENT}
                  onPress={() => setOrder(Status.SENT)}
                >
                  <StatusBadge status={Status.SENT} />
                </RadioButton>

                <RadioButton
                  style={{ width: "48%" }}
                  selected={order === Status.DENIED}
                  onPress={() => setOrder(Status.DENIED)}
                >
                  <StatusBadge status={Status.DENIED} />
                </RadioButton>
              </View>
            </View>
          </Table>

          <Table title="Serviços inclusos" icon={<FileText />}>
            <View style={CreateBudgetStyle.serviceItems}>
              {services ? (
                services.map((service) => (
                  <ServiceItem
                    key={service.id}
                    title={service.title}
                    description={service.description}
                    value={service.value}
                    quantity={service.quantity}
                    onEdit={() => setIsVisible((prev) => !prev)}
                  />
                ))
              ) : (
                <TextLabel type="textMd" color={Colors.GRAY_500}>
                  Nenhum serviço adicionado
                </TextLabel>
              )}
              <Button
                title="Adicionar serviço"
                icon={<Plus />}
                type="secondary"
                onPress={() => setIsVisible((prev) => !prev)}
              />
            </View>
          </Table>

          <CustomBottomSheet
            isVisible={isVisible}
            title="Serviço"
            onClose={() => setIsVisible(false)}
          >
            <View style={{ gap: 32 }}>
              <View style={CreateBudgetStyle.inputServiceContainer}>
                <TextInputComponent
                  placeholder="Design de interfaces"
                  value={serviceTitle}
                  onChangeText={setServiceTitle}
                />
                <TextInputComponent
                  placeholder="Criação de wireframes e protótipos de alta fidelidade"
                  multiline
                  style={{ borderRadius: 20 }}
                  value={serviceDescription}
                  onChangeText={setServiceDescription}
                />
                <View style={CreateBudgetStyle.inputWrapper}>
                  <TextInputComponent
                    money
                    fullSize
                    value={serviceValueFormatted}
                    onChangeText={handleServiceValueChange}
                    keyboardType="numeric"
                  />
                  <View style={CreateBudgetStyle.quantityContainer}>
                    <TouchableOpacity onPress={handleRemoveQuantity}>
                      <Minus
                        size={20}
                        color={
                          serviceQuantity <= 1
                            ? Colors.GRAY_400
                            : Colors.PURPLE_BASE
                        }
                      />
                    </TouchableOpacity>
                    <TextLabel
                      type="textMd"
                      color={Colors.GRAY_700}
                      style={CreateBudgetStyle.quantity}
                    >
                      {serviceQuantity}
                    </TextLabel>
                    <TouchableOpacity onPress={handleAddQuantity}>
                      <Plus
                        size={20}
                        color={
                          serviceQuantity >= 99
                            ? Colors.GRAY_400
                            : Colors.PURPLE_BASE
                        }
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              <View style={CreateBudgetStyle.line} />
            </View>
            <View style={CreateBudgetStyle.serviceActions}>
              <Button title="" type="delete" icon={<Trash size={24} />} />
              <Button
                title="Salvar"
                type="primary"
                icon={<Check size={24} />}
                onPress={handleAddService}
              />
            </View>
          </CustomBottomSheet>

          <Table
            title="Investimento"
            icon={<CreditCard />}
            style={{ marginBottom: 20 }}
          >
            <View style={CreateBudgetStyle.investmentItems}>
              <View style={CreateBudgetStyle.investmentCalcs}>
                <TextLabel type="textSm" color={Colors.GRAY_700}>
                  Subtotal
                </TextLabel>
                <View style={CreateBudgetStyle.discountItemField}>
                  <TextLabel type="textSm" color={Colors.GRAY_700}>
                    Desconto
                  </TextLabel>
                  <TextInputComponent
                    keyboardType="number-pad"
                    fullSize
                    percent
                    value={discount.toString()}
                    onChangeText={handleChangeDiscount}
                  />
                </View>
              </View>
              <View style={CreateBudgetStyle.numericalInvestContainer}>
                <View style={CreateBudgetStyle.numericalInvest}>
                  <TextLabel type="textXs" color={Colors.GRAY_600}>
                    {totalQuantity} itens
                  </TextLabel>
                  <View style={CreateBudgetStyle.priceItem}>
                    <TextLabel type="textXs" color={Colors.GRAY_700}>
                      R$
                    </TextLabel>
                    <TextLabel type="textSm" color={Colors.GRAY_700}>
                      {formatCurrency(subtotal)}
                    </TextLabel>
                  </View>
                </View>
                <View style={CreateBudgetStyle.discountItem}>
                  <TextLabel type="textXs" color={Colors.DANGER_BASE}>
                    - R$
                  </TextLabel>
                  <TextLabel type="textSm" color={Colors.DANGER_BASE}>
                    {formatCurrency(discountAmount)}
                  </TextLabel>
                </View>
              </View>
            </View>
            <View style={CreateBudgetStyle.tableLine} />
            <View style={CreateBudgetStyle.finalCalc}>
              <TextLabel type="titleSm" color={Colors.GRAY_600}>
                Valor total
              </TextLabel>
              <View>
                <TextLabel type="textXs" color={Colors.GRAY_600} striked>
                  R$ {formatCurrency(subtotal)}
                </TextLabel>
                <View style={CreateBudgetStyle.valueWithDiscount}>
                  <TextLabel type="textXs" color={Colors.GRAY_700}>
                    R$
                  </TextLabel>
                  <TextLabel type="titleLg" color={Colors.GRAY_700}>
                    {formatCurrency(totalWithDiscount)}
                  </TextLabel>
                </View>
              </View>
            </View>
          </Table>
        </View>
      </ScrollView>

      <View style={CreateBudgetStyle.line} />

      <View style={CreateBudgetStyle.footer}>
        <Button
          title="Cancelar"
          type="secondary"
          onPress={() => navigation.goBack()}
        />
        <Button
          title="Salvar"
          type="primary"
          icon={<Check size={24} />}
          onPress={handleAddBudget}
        />
      </View>
    </View>
  );
}
