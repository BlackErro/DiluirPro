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
import { calculateDilution, calculateMixRatio } from '../utils/calculations';
import { DilutionCalculation } from '../types/index';

export default function DilutionScreen() {
  const [componentA, setComponentA] = useState('');
  const [componentB, setComponentB] = useState('');
  const [thinnerPercentage, setThinnerPercentage] = useState('');
  const [mixRatio, setMixRatio] = useState('');
  const [totalVolume, setTotalVolume] = useState('');
  const [result, setResult] = useState<DilutionCalculation | null>(null);
  const [ratioResult, setRatioResult] = useState<number[] | null>(null);
  const [activeTab, setActiveTab] = useState<'manual' | 'ratio'>('manual');

  const handleManualCalculation = () => {
    const compA = parseFloat(componentA);
    const compB = parseFloat(componentB) || 0;
    const thinnerPerc = parseFloat(thinnerPercentage);

    if (isNaN(compA) || compA <= 0) {
      Alert.alert('Erro', 'Informe um valor válido para o Componente A');
      return;
    }

    if (isNaN(thinnerPerc) || thinnerPerc < 0 || thinnerPerc > 50) {
      Alert.alert('Erro', 'Informe um percentual de diluente entre 0 e 50%');
      return;
    }

    const calculation = calculateDilution(compA, compB, thinnerPerc);
    setResult(calculation);
  };

  const handleRatioCalculation = () => {
    const volume = parseFloat(totalVolume);
    
    if (isNaN(volume) || volume <= 0) {
      Alert.alert('Erro', 'Informe um volume total válido');
      return;
    }

    if (!mixRatio.trim()) {
      Alert.alert('Erro', 'Informe uma proporção válida (ex: 4:1 ou 3:1:1)');
      return;
    }

    try {
      const ratioCalculation = calculateMixRatio(mixRatio, volume);
      setRatioResult(ratioCalculation);
    } catch (error) {
      Alert.alert('Erro', 'Formato de proporção inválido. Use formato como 4:1 ou 3:1:1');
    }
  };

  const clearResults = () => {
    setResult(null);
    setRatioResult(null);
    setComponentA('');
    setComponentB('');
    setThinnerPercentage('');
    setMixRatio('');
    setTotalVolume('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'manual' && styles.activeTab]}
            onPress={() => setActiveTab('manual')}
          >
            <Text style={[styles.tabText, activeTab === 'manual' && styles.activeTabText]}>
              Cálculo Manual
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'ratio' && styles.activeTab]}
            onPress={() => setActiveTab('ratio')}
          >
            <Text style={[styles.tabText, activeTab === 'ratio' && styles.activeTabText]}>
              Por Proporção
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'manual' ? (
          <View style={styles.inputSection}>
            <Text style={styles.sectionTitle}>Cálculo Manual de Diluição</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Componente A (ml) *</Text>
              <TextInput
                style={styles.input}
                value={componentA}
                onChangeText={setComponentA}
                placeholder="Ex: 1000"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Componente B (ml)</Text>
              <TextInput
                style={styles.input}
                value={componentB}
                onChangeText={setComponentB}
                placeholder="Ex: 250 (opcional)"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Percentual de Diluente (%) *</Text>
              <TextInput
                style={styles.input}
                value={thinnerPercentage}
                onChangeText={setThinnerPercentage}
                placeholder="Ex: 10"
                keyboardType="numeric"
              />
            </View>

            <TouchableOpacity style={styles.calculateButton} onPress={handleManualCalculation}>
              <Ionicons name="calculator" size={20} color="white" />
              <Text style={styles.calculateButtonText}>Calcular</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.inputSection}>
            <Text style={styles.sectionTitle}>Cálculo por Proporção</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Proporção *</Text>
              <TextInput
                style={styles.input}
                value={mixRatio}
                onChangeText={setMixRatio}
                placeholder="Ex: 4:1 ou 3:1:1"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Volume Total (ml) *</Text>
              <TextInput
                style={styles.input}
                value={totalVolume}
                onChangeText={setTotalVolume}
                placeholder="Ex: 1250"
                keyboardType="numeric"
              />
            </View>

            <TouchableOpacity style={styles.calculateButton} onPress={handleRatioCalculation}>
              <Ionicons name="calculator" size={20} color="white" />
              <Text style={styles.calculateButtonText}>Calcular</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Resultados */}
        {result && activeTab === 'manual' && (
          <View style={styles.resultSection}>
            <Text style={styles.resultTitle}>Resultado da Diluição</Text>
            
            <View style={styles.resultCard}>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Componente A:</Text>
                <Text style={styles.resultValue}>{result.componentA} ml</Text>
              </View>
              
              {result.componentB && (
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Componente B:</Text>
                  <Text style={styles.resultValue}>{result.componentB} ml</Text>
                </View>
              )}
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Diluente ({result.thinnerPercentage}%):</Text>
                <Text style={styles.resultValue}>{result.thinner} ml</Text>
              </View>
              
              <View style={[styles.resultRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Volume Total:</Text>
                <Text style={styles.totalValue}>{result.total} ml</Text>
              </View>
            </View>
          </View>
        )}

        {ratioResult && activeTab === 'ratio' && (
          <View style={styles.resultSection}>
            <Text style={styles.resultTitle}>Resultado da Proporção</Text>
            
            <View style={styles.resultCard}>
              {ratioResult.map((volume, index) => (
                <View key={index} style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Componente {index + 1}:</Text>
                  <Text style={styles.resultValue}>{volume} ml</Text>
                </View>
              ))}
              
              <View style={[styles.resultRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Proporção:</Text>
                <Text style={styles.totalValue}>{mixRatio}</Text>
              </View>
            </View>
          </View>
        )}

        {(result || ratioResult) && (
          <TouchableOpacity style={styles.clearButton} onPress={clearResults}>
            <Ionicons name="refresh" size={20} color="#666" />
            <Text style={styles.clearButtonText}>Limpar e Calcular Novamente</Text>
          </TouchableOpacity>
        )}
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
    backgroundColor: '#4CAF50',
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
  },
  clearButtonText: {
    color: '#666',
    fontSize: 16,
    marginLeft: 8,
  },
});