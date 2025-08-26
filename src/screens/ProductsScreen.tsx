import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../types/index';

// Produtos pré-cadastrados para demonstração
const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Primer Epóxi Bicomponente',
    type: 'primer',
    brand: 'Sherwin Williams',
    mixRatio: '4:1',
    thinnerPercentage: 10,
    coverage: 8,
    dryingTime: {
      touchDry: 30,
      hardDry: 8,
    },
    potLife: 240,
    inductionTime: 15,
    solidsContent: 75,
  },
  {
    id: '2',
    name: 'Tinta Poliuretano Acrílico',
    type: 'topcoat',
    brand: 'PPG',
    mixRatio: '3:1',
    thinnerPercentage: 15,
    coverage: 12,
    dryingTime: {
      touchDry: 45,
      hardDry: 12,
    },
    potLife: 180,
    solidsContent: 65,
  },
  {
    id: '3',
    name: 'Diluente Epóxi',
    type: 'thinner',
    brand: 'Sherwin Williams',
    coverage: 0,
    dryingTime: {
      touchDry: 0,
      hardDry: 0,
    },
  },
];

export default function ProductsScreen() {
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    type: 'primer',
    brand: '',
    mixRatio: '',
    thinnerPercentage: 0,
    coverage: 0,
    dryingTime: {
      touchDry: 0,
      hardDry: 0,
    },
    potLife: 0,
    inductionTime: 0,
    solidsContent: 0,
  });

  const productTypes = [
    { key: 'all', label: 'Todos' },
    { key: 'primer', label: 'Primer' },
    { key: 'intermediate', label: 'Intermediário' },
    { key: 'topcoat', label: 'Acabamento' },
    { key: 'thinner', label: 'Diluente' },
    { key: 'hardener', label: 'Endurecedor' },
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchText.toLowerCase());
    const matchesType = selectedType === 'all' || product.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getTypeColor = (type: string): string => {
    switch (type) {
      case 'primer': return '#4CAF50';
      case 'intermediate': return '#FF9800';
      case 'topcoat': return '#2196F3';
      case 'thinner': return '#9C27B0';
      case 'hardener': return '#f44336';
      default: return '#666';
    }
  };

  const getTypeLabel = (type: string): string => {
    const typeObj = productTypes.find(t => t.key === type);
    return typeObj ? typeObj.label : type;
  };

  const addProduct = () => {
    if (!newProduct.name?.trim() || !newProduct.brand?.trim()) {
      Alert.alert('Erro', 'Preencha pelo menos o nome e a marca do produto');
      return;
    }

    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name!,
      type: newProduct.type as any,
      brand: newProduct.brand!,
      mixRatio: newProduct.mixRatio || undefined,
      thinnerPercentage: newProduct.thinnerPercentage || undefined,
      coverage: newProduct.coverage || 0,
      dryingTime: {
        touchDry: newProduct.dryingTime?.touchDry || 0,
        hardDry: newProduct.dryingTime?.hardDry || 0,
      },
      potLife: newProduct.potLife || undefined,
      inductionTime: newProduct.inductionTime || undefined,
      solidsContent: newProduct.solidsContent || undefined,
    };

    setProducts([...products, product]);
    setShowAddModal(false);
    resetNewProduct();
  };

  const resetNewProduct = () => {
    setNewProduct({
      name: '',
      type: 'primer',
      brand: '',
      mixRatio: '',
      thinnerPercentage: 0,
      coverage: 0,
      dryingTime: {
        touchDry: 0,
        hardDry: 0,
      },
      potLife: 0,
      inductionTime: 0,
      solidsContent: 0,
    });
  };

  const removeProduct = (id: string) => {
    Alert.alert(
      'Confirmar',
      'Deseja remover este produto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => {
            setProducts(products.filter(p => p.id !== id));
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Produtos Cadastrados</Text>
          <Text style={styles.subtitle}>
            Gerencie fichas técnicas de tintas e componentes
          </Text>
        </View>

        {/* Busca */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar produtos..."
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* Filtros por tipo */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersContainer}>
          {productTypes.map((type) => (
            <TouchableOpacity
              key={type.key}
              style={[
                styles.filterButton,
                selectedType === type.key && styles.activeFilterButton,
              ]}
              onPress={() => setSelectedType(type.key)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  selectedType === type.key && styles.activeFilterButtonText,
                ]}
              >
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Lista de produtos */}
        <View style={styles.productsContainer}>
          {filteredProducts.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="library-outline" size={64} color="#ccc" />
              <Text style={styles.emptyStateText}>Nenhum produto encontrado</Text>
              <Text style={styles.emptyStateSubtext}>
                {searchText ? 'Tente uma busca diferente' : 'Adicione produtos usando o botão abaixo'}
              </Text>
            </View>
          ) : (
            filteredProducts.map((product) => (
              <View key={product.id} style={styles.productCard}>
                <View style={styles.productHeader}>
                  <View style={styles.productInfo}>
                    <View style={[styles.typeIndicator, { backgroundColor: getTypeColor(product.type) }]} />
                    <View style={styles.productDetails}>
                      <Text style={styles.productName}>{product.name}</Text>
                      <Text style={styles.productBrand}>{product.brand}</Text>
                      <Text style={styles.productType}>{getTypeLabel(product.type)}</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeProduct(product.id)}
                  >
                    <Ionicons name="trash" size={18} color="#f44336" />
                  </TouchableOpacity>
                </View>

                <View style={styles.productSpecs}>
                  {product.mixRatio && (
                    <View style={styles.specItem}>
                      <Text style={styles.specLabel}>Proporção:</Text>
                      <Text style={styles.specValue}>{product.mixRatio}</Text>
                    </View>
                  )}
                  {product.thinnerPercentage && (
                    <View style={styles.specItem}>
                      <Text style={styles.specLabel}>Diluente:</Text>
                      <Text style={styles.specValue}>{product.thinnerPercentage}%</Text>
                    </View>
                  )}
                  {product.coverage > 0 && (
                    <View style={styles.specItem}>
                      <Text style={styles.specLabel}>Rendimento:</Text>
                      <Text style={styles.specValue}>{product.coverage} m²/L</Text>
                    </View>
                  )}
                  {product.potLife && (
                    <View style={styles.specItem}>
                      <Text style={styles.specLabel}>Pot-life:</Text>
                      <Text style={styles.specValue}>{product.potLife} min</Text>
                    </View>
                  )}
                </View>
              </View>
            ))
          )}
        </View>

        {/* Botão adicionar */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Ionicons name="add" size={24} color="white" />
          <Text style={styles.addButtonText}>Adicionar Produto</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modal de adição */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Novo Produto</Text>
            <TouchableOpacity onPress={addProduct}>
              <Text style={styles.saveText}>Salvar</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nome do Produto *</Text>
              <TextInput
                style={styles.input}
                value={newProduct.name}
                onChangeText={(text) => setNewProduct({ ...newProduct, name: text })}
                placeholder="Ex: Primer Epóxi"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Marca *</Text>
              <TextInput
                style={styles.input}
                value={newProduct.brand}
                onChangeText={(text) => setNewProduct({ ...newProduct, brand: text })}
                placeholder="Ex: Sherwin Williams"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Tipo</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {productTypes.slice(1).map((type) => (
                  <TouchableOpacity
                    key={type.key}
                    style={[
                      styles.typeButton,
                      newProduct.type === type.key && styles.activeTypeButton,
                    ]}
                    onPress={() => setNewProduct({ ...newProduct, type: type.key as any })}
                  >
                    <Text
                      style={[
                        styles.typeButtonText,
                        newProduct.type === type.key && styles.activeTypeButtonText,
                      ]}
                    >
                      {type.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Proporção de Mistura</Text>
              <TextInput
                style={styles.input}
                value={newProduct.mixRatio}
                onChangeText={(text) => setNewProduct({ ...newProduct, mixRatio: text })}
                placeholder="Ex: 4:1 ou 3:1:1"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Rendimento (m²/L)</Text>
              <TextInput
                style={styles.input}
                value={newProduct.coverage?.toString()}
                onChangeText={(text) => setNewProduct({ ...newProduct, coverage: parseFloat(text) || 0 })}
                placeholder="Ex: 8"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Pot-life (minutos)</Text>
              <TextInput
                style={styles.input}
                value={newProduct.potLife?.toString()}
                onChangeText={(text) => setNewProduct({ ...newProduct, potLife: parseInt(text) || 0 })}
                placeholder="Ex: 240"
                keyboardType="numeric"
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  filtersContainer: {
    marginBottom: 20,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'white',
    borderRadius: 20,
    marginRight: 8,
    elevation: 1,
  },
  activeFilterButton: {
    backgroundColor: '#2196F3',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#666',
  },
  activeFilterButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  productsContainer: {
    marginBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  productInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  typeIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  productDetails: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  productBrand: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  productType: {
    fontSize: 12,
    color: '#999',
    textTransform: 'uppercase',
  },
  removeButton: {
    padding: 4,
  },
  productSpecs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  specItem: {
    flexDirection: 'row',
    marginRight: 16,
    marginBottom: 4,
  },
  specLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 4,
  },
  specValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cancelText: {
    fontSize: 16,
    color: '#666',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  saveText: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'white',
  },
  typeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'white',
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  activeTypeButton: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  typeButtonText: {
    fontSize: 14,
    color: '#666',
  },
  activeTypeButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});