import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { calculateConsumption, calculateTheoreticalConsumption } from '../utils/calculations';
import { ConsumptionCalculation } from '../types/index';

export default function ConsumptionScreen() {
  const [area, setArea] = useState('');
  const [thickness, setThickness] = useState('');
  const [coverage, setCoverage] = useState('');
  const [coats, setCoats] = useState('1');
  const [wastePercentage, setWastePercentage] = useState('10');
  const [result, setResult] = useState<ConsumptionCalculation | null>(null);
  const [theoreticalResult, setTheoreticalResult] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'thickness' | 'theoretical'>('thickness');

  const handleThicknessCalculation = () => {
    const areaValue = parseFloat(area);
    const thicknessValue = parseFloat(thickness);
    const coverageValue = parseFloat(coverage);
    const coatsValue = parseInt(coats) || 1;

    if (isNaN(areaValue) || areaValue <= 0) {
      Alert.alert('Erro', 'Informe uma área válida');
      return;
    }

    if (isNaN(thicknessValue) || thicknessValue <= 0) {
      Alert.alert('Erro', 'Informe uma espessura válida');
      return;
    }

    if (isNaN(coverageValue) || coverageValue <= 0) {
      Alert.alert('Erro', 'Informe um rendimento válido');
      return;
    }

    if (coatsValue <= 0) {
      Alert.alert('Erro', 'Número de demãos deve ser maior que zero');
      return;
    }

    const calculation = calculateConsumption(areaValue, thicknessValue, coverageValue, coatsValue);
    setResult(calculation);
  };

  const handleTheoreticalCalculation = () => {
    const areaValue = parseFloat(area);
    const coverageValue = parseFloat(coverage);
    const coatsValue = parseInt(coats) || 1;
    const wasteValue = parseFloat(wastePercentage) || 10;

    if (isNaN(areaValue) || areaValue <= 0) {
      Alert.alert('Erro', 'Informe uma área válida');
      return;
    }

    if (isNaN(coverageValue) || coverageValue <= 0) {
      Alert.alert('Erro', 'Informe um rendimento válido');
      return;
    }

    if (coatsValue <= 0) {
      Alert.alert('Erro', 'Número de demãos deve ser maior que zero');
      return;
    }

    const calculation = calculateTheoreticalConsumption(areaValue, coverageValue, coatsValue, wasteValue);
    setTheoreticalResult(calculation);
  };

  const clearResults = () => {
    setResult(null);
    setTheoreticalResult(null);
    setArea('');
    setThickness('');
    setCoverage('');
    setCoats('1');
    setWastePercentage('10');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'thickness' && styles.activeTab]}
            onPress={() => setActiveTab('thickness')}
          >
            <Text style={[styles.tabText, activeTab === 'thickness' && styles.activeTabText]}>
              Por Espessura
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'theoretical' && styles.activeTab]}
            onPress={() => setActiveTab('theoretical')}
          >
            <Text style={[styles.tabText, activeTab === 'theoretical' && styles.activeTabText]}>
              Teórico
            </Text>
          </TouchableOpacity>
        </View>

        {/* Inputs Comuns */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>
            {activeTab === 'thickness' ? 'Cálculo por Espessura' : 'Cálculo Teórico'}
          </Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Área (m²) *</Text>
            <TextInput
              style={styles.input}
              value={area}
              onChangeText={setArea}
              placeholder="Ex: 100"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Rendimento (m²/L) *</Text>
            <TextInput
              style={styles.input}
              value={coverage}
              onChangeText={setCoverage}
              placeholder="Ex: 8"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Número de Demãos *</Text>
            <TextInput
              style={styles.input}
              value={coats}
              onChangeText={setCoats}
              placeholder="Ex: 2"
              keyboardType="numeric"
            />
          </View>

          {activeTab === 'thickness' ? (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Espessura (μm) *</Text>
              <TextInput
                style={styles.input}
                value={thickness}
                onChangeText={setThickness}
                placeholder="Ex: 80"
                keyboardType="numeric"
              />
            </View>
          ) : (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Percentual de Perda (%)</Text>
              <TextInput
                style={styles.input}
                value={wastePercentage}
                onChangeText={setWastePercentage}
                placeholder="Ex: 10"
                keyboardType="numeric"
              />
            </View>
          )}

          <TouchableOpacity 
            style={styles.calculateButton} 
            onPress={activeTab === 'thickness' ? handleThicknessCalculation : handleTheoreticalCalculation}
          >
            <Ionicons name="calculator" size={20} color="white" />
            <Text style={styles.calculateButtonText}>Calcular Consumo</Text>
          </TouchableOpacity>
        </View>

        {/* Resultados por Espessura */}
        {result && activeTab === 'thickness' && (
          <View style={styles.resultSection}>
            <Text style={styles.resultTitle}>Resultado do Consumo</Text>
            
            <View style={styles.resultCard}>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Área:</Text>
                <Text style={styles.resultValue}>{result.area} m²</Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Espessura:</Text>
                <Text style={styles.resultValue}>{result.thickness} μm</Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Rendimento:</Text>
                <Text style={styles.resultValue}>{result.coverage} m²/L</Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Número de demãos:</Text>
                <Text style={styles.resultValue}>{result.coats}</Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Volume por demão:</Text>
                <Text style={styles.resultValue}>{result.volumePerCoat} L</Text>
              </View>
              
              <View style={[styles.resultRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Volume Total:</Text>
                <Text style={styles.totalValue}>{result.totalVolume} L</Text>
              </View>
            </View>
          </View>
        )}

        {/* Resultados Teóricos */}
        {theoreticalResult && activeTab === 'theoretical' && (
          <View style={styles.resultSection}>
            <Text style={styles.resultTitle}>Resultado Teórico</Text>
            
            <View style={styles.resultCard}>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Área:</Text>
                <Text style={styles.resultValue}>{area} m²</Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Rendimento:</Text>
                <Text style={styles.resultValue}>{coverage} m²/L</Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Número de demãos:</Text>
                <Text style={styles.resultValue}>{coats}</Text>
              </View>
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Percentual de perda:</Text>
                <Text style={styles.resultValue}>{wastePercentage}%</Text>
              </View>
              
              <View style={[styles.resultRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Volume Necessário:</Text>
                <Text style={styles.totalValue}>{theoreticalResult} L</Text>
              </View>
            </View>
          </View>
        )}

        {(result || theoreticalResult) && (
          <TouchableOpacity style={styles.clearButton} onPress={clearResults}>
            <Ionicons name="refresh" size={20} color="#666" />
            <Text style={styles.clearButtonText}>Limpar e Calcular Novamente</Text>
          </TouchableOpacity>
        )}

        {/* Dicas */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💡 Dicas de Consumo</Text>
          <Text style={styles.tipText}>
            • O cálculo por espessura é mais preciso para tintas com especificação técnica
          </Text>
          <Text style={styles.tipText}>
            • O cálculo teórico é baseado no rendimento informado pelo fabricante
          </Text>
          <Text style={styles.tipText}>
            • Sempre considere um percentual de perda para desperdícios e retoques
          </Text>
          <Text style={styles.tipText}>
            • Superfícies rugosas podem consumir até 30% mais tinta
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 20,
    elevation: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#2196F3',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
  },
  activeTabText: {
    color: 'white',
    fontWeight: '600',
  },
  inputSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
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
  calculateButton: {
    backgroundColor: '#2196F3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    marginTop: 10,
  },
  calculateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  resultSection: {
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  resultCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    elevation: 3,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  resultLabel: {
    fontSize: 16,
    color: '#666',
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  totalRow: {
    borderBottomWidth: 0,
    borderTopWidth: 2,
    borderTopColor: '#2196F3',
    marginTop: 8,
    paddingTop: 12,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2196F3',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
  },
  clearButtonText: {
    color: '#666',
    fontSize: 16,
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