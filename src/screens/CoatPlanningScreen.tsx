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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CoatPlan } from '../types/index';

export default function CoatPlanningScreen() {
  const [coats, setCoats] = useState<CoatPlan[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCoat, setNewCoat] = useState({
    name: '',
    thickness: '',
    intervalTime: '',
  });

  const addCoat = () => {
    if (!newCoat.name.trim()) {
      Alert.alert('Erro', 'Informe o nome da demão');
      return;
    }

    const thickness = parseFloat(newCoat.thickness);
    const intervalTime = parseFloat(newCoat.intervalTime);

    if (isNaN(thickness) || thickness <= 0) {
      Alert.alert('Erro', 'Informe uma espessura válida');
      return;
    }

    if (isNaN(intervalTime) || intervalTime < 0) {
      Alert.alert('Erro', 'Informe um intervalo válido');
      return;
    }

    const coat: CoatPlan = {
      id: Date.now().toString(),
      name: newCoat.name,
      product: {
        id: 'temp',
        name: newCoat.name,
        type: 'primer',
        brand: 'Genérico',
        coverage: 8,
        dryingTime: {
          touchDry: 30,
          hardDry: 8,
        },
      },
      thickness,
      intervalTime,
      order: coats.length + 1,
    };

    setCoats([...coats, coat]);
    setNewCoat({ name: '', thickness: '', intervalTime: '' });
    setShowAddForm(false);
  };

  const removeCoat = (id: string) => {
    Alert.alert(
      'Confirmar',
      'Deseja remover esta demão?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => {
            const updatedCoats = coats.filter(coat => coat.id !== id)
              .map((coat, index) => ({ ...coat, order: index + 1 }));
            setCoats(updatedCoats);
          },
        },
      ]
    );
  };

  const moveCoat = (id: string, direction: 'up' | 'down') => {
    const currentIndex = coats.findIndex(coat => coat.id === id);
    if (currentIndex === -1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= coats.length) return;

    const newCoats = [...coats];
    [newCoats[currentIndex], newCoats[newIndex]] = [newCoats[newIndex], newCoats[currentIndex]];
    
    // Atualizar ordem
    const updatedCoats = newCoats.map((coat, index) => ({ ...coat, order: index + 1 }));
    setCoats(updatedCoats);
  };

  const getTotalThickness = () => {
    return coats.reduce((total, coat) => total + coat.thickness, 0);
  };

  const getTotalTime = () => {
    return coats.reduce((total, coat) => total + coat.intervalTime, 0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Planejamento de Demãos</Text>
          <Text style={styles.subtitle}>
            Organize as camadas de tinta e intervalos de aplicação
          </Text>
        </View>

        {/* Resumo */}
        {coats.length > 0 && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Resumo do Sistema</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total de demãos:</Text>
              <Text style={styles.summaryValue}>{coats.length}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Espessura total:</Text>
              <Text style={styles.summaryValue}>{getTotalThickness()} μm</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tempo total:</Text>
              <Text style={styles.summaryValue}>{getTotalTime()} horas</Text>
            </View>
          </View>
        )}

        {/* Lista de Demãos */}
        {coats.map((coat, index) => (
          <View key={coat.id} style={styles.coatCard}>
            <View style={styles.coatHeader}>
              <View style={styles.coatInfo}>
                <Text style={styles.coatOrder}>{coat.order}ª</Text>
                <View>
                  <Text style={styles.coatName}>{coat.name}</Text>
                  <Text style={styles.coatDetails}>
                    {coat.thickness} μm • {coat.intervalTime}h intervalo
                  </Text>
                </View>
              </View>
              <View style={styles.coatActions}>
                <TouchableOpacity
                  style={[styles.actionButton, index === 0 && styles.disabledButton]}
                  onPress={() => moveCoat(coat.id, 'up')}
                  disabled={index === 0}
                >
                  <Ionicons name="chevron-up" size={16} color={index === 0 ? '#ccc' : '#666'} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionButton, index === coats.length - 1 && styles.disabledButton]}
                  onPress={() => moveCoat(coat.id, 'down')}
                  disabled={index === coats.length - 1}
                >
                  <Ionicons name="chevron-down" size={16} color={index === coats.length - 1 ? '#ccc' : '#666'} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionButton, styles.deleteButton]}
                  onPress={() => removeCoat(coat.id)}
                >
                  <Ionicons name="trash" size={16} color="#f44336" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {/* Formulário de Adição */}
        {showAddForm ? (
          <View style={styles.addForm}>
            <Text style={styles.formTitle}>Nova Demão</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nome da Demão *</Text>
              <TextInput
                style={styles.input}
                value={newCoat.name}
                onChangeText={(text) => setNewCoat({ ...newCoat, name: text })}
                placeholder="Ex: Primer Epóxi"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Espessura (μm) *</Text>
              <TextInput
                style={styles.input}
                value={newCoat.thickness}
                onChangeText={(text) => setNewCoat({ ...newCoat, thickness: text })}
                placeholder="Ex: 80"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Intervalo para próxima demão (horas) *</Text>
              <TextInput
                style={styles.input}
                value={newCoat.intervalTime}
                onChangeText={(text) => setNewCoat({ ...newCoat, intervalTime: text })}
                placeholder="Ex: 8"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.formActions}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => {
                  setShowAddForm(false);
                  setNewCoat({ name: '', thickness: '', intervalTime: '' });
                }}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.button, styles.addButton]}
                onPress={addCoat}
              >
                <Text style={styles.addButtonText}>Adicionar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.showFormButton}
            onPress={() => setShowAddForm(true)}
          >
            <Ionicons name="add" size={24} color="white" />
            <Text style={styles.showFormButtonText}>Adicionar Demão</Text>
          </TouchableOpacity>
        )}

        {/* Dicas */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💡 Dicas de Planejamento</Text>
          <Text style={styles.tipText}>
            • Respeite sempre os intervalos mínimos entre demãos
          </Text>
          <Text style={styles.tipText}>
            • Considere as condições ambientais (temperatura e umidade)
          </Text>
          <Text style={styles.tipText}>
            • Primer deve ser aplicado primeiro, seguido de intermediário e acabamento
          </Text>
          <Text style={styles.tipText}>
            • Verifique a compatibilidade entre os produtos
          </Text>
        </View>
      </ScrollView>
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
  summaryCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2196F3',
  },
  coatCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  coatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coatInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  coatOrder: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3',
    marginRight: 12,
    minWidth: 30,
  },
  coatName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  coatDetails: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  coatActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
    marginLeft: 4,
  },
  disabledButton: {
    opacity: 0.3,
  },
  deleteButton: {
    marginLeft: 8,
  },
  addForm: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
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
    backgroundColor: '#f9f9f9',
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f5f5f5',
    marginRight: 8,
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    marginLeft: 8,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  showFormButton: {
    backgroundColor: '#FF9800',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  showFormButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  tipsSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
});