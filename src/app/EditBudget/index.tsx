import { TextLabel } from "@/components/TextLabel";
import { Alert, ScrollView, TouchableOpacity, View } from "react-native";
import { EditBudgetStyle } from "./style"; // Certifique-of de que o estilo existe ou aponte para o CreateBudgetStyle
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
import { useNavigation, useRoute } from "@react-navigation/native";
import { Table } from "@/components/Table";
import { TextInputComponent } from "@/components/TextInputComponent";
import { StatusBadge } from "@/components/StatusBadge";
import { Status } from "@/types/status";
import { useState, useMemo, useEffect } from "react";
import { RadioButton } from "@/components/Radio";
import { ServiceItem } from "@/components/ServiceItem";
import { Button } from "@/components/Button";
import { formatCurrency, formatOnlyNumbers } from "@/utils/formatter";
import { CustomBottomSheet } from "@/components/CustomBottomSheet";
import { itemsStorage, ServicesType } from "@/storage/itemsStorage";

export function EditBudget({ route }: { route: any }) {
  const navigation = useNavigation();
  const [budget, setBudget] = useState<any>(null);

  const [order, setOrder] = useState<Status>(Status.DRAFT);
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

  // Estado para controlar edição de serviço
  const [editingServiceId, setEditingServiceId] = useState<number | null>(null);

  // Carregar dados do orçamento
  useEffect(() => {
    const loadBudget = async () => {
      try {
        console.log("Carregando orçamento com ID:", route.params.id);
        const budgetData = await itemsStorage.getById(route.params.id);
        console.log("Dados carregados:", budgetData);
        if (budgetData) {
          setBudget(budgetData);
          setOrder(budgetData.status);
          setTitle(budgetData.title);
          setClient(budgetData.client);
          setServices(budgetData.services || []);
          setDiscount(budgetData.discountPercentage || 0);
        } else {
          console.log("Orçamento não encontrado");
          Alert.alert("Erro", "Orçamento não encontrado.");
          navigation.goBack();
        }
      } catch (error) {
        console.error("Erro ao carregar orçamento:", error);
        Alert.alert("Erro", "Não foi possível carregar o orçamento.");
        navigation.goBack();
      }
    };

    if (route.params?.id) {
      loadBudget();
    } else {
      console.log("ID não fornecido");
      Alert.alert("Erro", "ID do orçamento não fornecido.");
      navigation.goBack();
    }
  }, [route.params?.id]);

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
    if (serviceQuantity >= 99) return;
    setServiceQuantity((prev) => prev + 1);
  }

  function handleRemoveQuantity() {
    if (serviceQuantity <= 1) return;
    setServiceQuantity((prev) => prev - 1);
  }

  function handleUpdateBudget() {
    if (!budget) return;

    itemsStorage.update(budget.id, {
      ...budget,
      title: title,
      value: totalWithDiscount,
      status: order,
      client: client,
      services: services,
      discountPercentage: discount,
      lastUpdateDate: new Date().toLocaleDateString(),
    });

    navigation.goBack();
    Alert.alert("Sucesso", "As alterações foram salvas.");
  }

  function handleAddService() {
    if (editingServiceId !== null) {
      // Editando serviço existente
      setServices((prev) =>
        prev.map((service) =>
          service.id === editingServiceId
            ? {
                ...service,
                title: serviceTitle,
                description: serviceDescription,
                value: serviceValue,
                quantity: serviceQuantity,
              }
            : service,
        ),
      );
      Alert.alert("Sucesso", "Serviço foi editado com sucesso.");
    } else {
      // Adicionando novo serviço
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
      Alert.alert("Sucesso", "Serviço foi adicionado com sucesso.");
    }

    setIsVisible(false);
    setServiceTitle("");
    setServiceDescription("");
    setServiceValue(0);
    setServiceValueFormatted("");
    setServiceQuantity(1);
    setEditingServiceId(null);
  }

  // Função para remover um serviço da lista durante a edição
  function handleRemoveService(id: number) {
    setServices((prev) => prev.filter((s) => s.id !== id));
  }

  // Função para editar um serviço existente
  function handleEditService(service: ServicesType) {
    setEditingServiceId(service.id);
    setServiceTitle(service.title);
    setServiceDescription(service.description);
    setServiceValue(service.value);
    setServiceValueFormatted(formatCurrency(service.value));
    setServiceQuantity(service.quantity);
    setIsVisible(true);
  }

  return (
    <View style={EditBudgetStyle.container}>
      {budget ? (
        <>
          <ScrollView style={EditBudgetStyle.scrollable}>
            <View style={EditBudgetStyle.header}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <ChevronLeft size={24} color={Colors.GRAY_600} />
              </TouchableOpacity>
              <TextLabel type="titleSm" color={Colors.GRAY_700}>
                Editar Orçamento
              </TextLabel>
            </View>

            <View style={EditBudgetStyle.line} />

            <View style={EditBudgetStyle.tableSection}>
              <Table title="Informações gerais" icon={<Store />}>
                <View style={EditBudgetStyle.textInfo}>
                  <TextInputComponent
                    placeholder="Título"
                    value={title}
                    onChangeText={setTitle}
                  />
                  <TextInputComponent
                    placeholder="Cliente"
                    value={client}
                    onChangeText={setClient}
                  />
                </View>
              </Table>

              <Table title="Status" icon={<Tag />}>
                <View style={EditBudgetStyle.radioFilters}>
                  {Object.values(Status).map((statusValue) => (
                    <RadioButton
                      key={statusValue}
                      style={{ width: "48%" }}
                      selected={order === statusValue}
                      onPress={() => setOrder(statusValue)}
                    >
                      <StatusBadge status={statusValue} />
                    </RadioButton>
                  ))}
                </View>
              </Table>

              <Table title="Serviços inclusos" icon={<FileText />}>
                <View style={EditBudgetStyle.serviceItems}>
                  {services.length > 0 ? (
                    services.map((service) => (
                      <ServiceItem
                        key={service.id}
                        title={service.title}
                        description={service.description}
                        value={service.value}
                        quantity={service.quantity}
                        onEdit={() => handleEditService(service)}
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
                    onPress={() => {
                      setEditingServiceId(null);
                      setServiceTitle("");
                      setServiceDescription("");
                      setServiceValue(0);
                      setServiceValueFormatted("");
                      setServiceQuantity(1);
                      setIsVisible(true);
                    }}
                  />
                </View>
              </Table>

              <Table
                title="Investimento"
                icon={<CreditCard />}
                style={{ marginBottom: 20 }}
              >
                <View style={EditBudgetStyle.investmentItems}>
                  <View style={EditBudgetStyle.investmentCalcs}>
                    <TextLabel type="textSm" color={Colors.GRAY_700}>
                      Subtotal
                    </TextLabel>
                    <View style={EditBudgetStyle.discountItemField}>
                      <TextLabel type="textSm" color={Colors.GRAY_700}>
                        Desconto
                      </TextLabel>
                      <TextInputComponent
                        keyboardType="number-pad"
                        fullSize
                        percent
                        value={discount.toString()}
                        onChangeText={(text) =>
                          setDiscount(parseInt(text, 10) || 0)
                        }
                      />
                    </View>
                  </View>
                  <View style={EditBudgetStyle.numericalInvestContainer}>
                    <View style={EditBudgetStyle.numericalInvest}>
                      <TextLabel type="textXs" color={Colors.GRAY_600}>
                        {totalQuantity} itens
                      </TextLabel>
                      <View style={EditBudgetStyle.priceItem}>
                        <TextLabel type="textXs" color={Colors.GRAY_700}>
                          R$
                        </TextLabel>
                        <TextLabel type="textSm" color={Colors.GRAY_700}>
                          {formatCurrency(subtotal)}
                        </TextLabel>
                      </View>
                    </View>
                    <View style={EditBudgetStyle.discountItem}>
                      <TextLabel type="textXs" color={Colors.DANGER_BASE}>
                        - R$
                      </TextLabel>
                      <TextLabel type="textSm" color={Colors.DANGER_BASE}>
                        {formatCurrency(discountAmount)}
                      </TextLabel>
                    </View>
                  </View>
                </View>
                <View style={EditBudgetStyle.tableLine} />
                <View style={EditBudgetStyle.finalCalc}>
                  <TextLabel type="titleSm" color={Colors.GRAY_600}>
                    Valor total
                  </TextLabel>
                  <View>
                    <TextLabel type="textXs" color={Colors.GRAY_600} striked>
                      R$ {formatCurrency(subtotal)}
                    </TextLabel>
                    <View style={EditBudgetStyle.valueWithDiscount}>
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

          <View style={EditBudgetStyle.line} />

          <View style={EditBudgetStyle.footer}>
            <Button
              title="Cancelar"
              type="secondary"
              onPress={() => navigation.goBack()}
            />
            <Button
              title="Salvar"
              type="primary"
              icon={<Check size={24} />}
              onPress={handleUpdateBudget}
            />
          </View>
        </>
      ) : (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <TextLabel type="textMd" color={Colors.GRAY_500}>
            Carregando...
          </TextLabel>
        </View>
      )}

      <CustomBottomSheet
        isVisible={isVisible}
        title="Serviço"
        onClose={() => {
          setIsVisible(false);
          setEditingServiceId(null);
          setServiceTitle("");
          setServiceDescription("");
          setServiceValue(0);
          setServiceValueFormatted("");
          setServiceQuantity(1);
        }}
      >
        <View style={{ gap: 32 }}>
          <View style={EditBudgetStyle.inputServiceContainer}>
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
            <View style={EditBudgetStyle.inputWrapper}>
              <TextInputComponent
                money
                fullSize
                value={serviceValueFormatted}
                onChangeText={handleServiceValueChange}
                keyboardType="numeric"
              />
              <View style={EditBudgetStyle.quantityContainer}>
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
                  style={EditBudgetStyle.quantity}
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
          <View style={EditBudgetStyle.line} />
        </View>
        <View style={EditBudgetStyle.serviceActions}>
          <Button title="" type="delete" icon={<Trash size={24} />} />
          <Button
            title="Salvar"
            type="primary"
            icon={<Check size={24} />}
            onPress={handleAddService}
          />
        </View>
      </CustomBottomSheet>
    </View>
  );
}
