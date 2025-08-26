import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { calculateRemainingPotLife, formatTime } from '../utils/calculations';

interface Timer {
  id: string;
  name: string;
  startTime: Date;
  duration: number; // em minutos
  type: 'potlife' | 'drying' | 'induction';
  isActive: boolean;
}

export default function TimeControlScreen() {
  const [timers, setTimers] = useState<Timer[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Atualizar o tempo atual a cada segundo
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const addTimer = (type: 'potlife' | 'drying' | 'induction') => {
    let name = '';
    let duration = 0;

    switch (type) {
      case 'potlife':
        name = 'Pot-life da Mistura';
        duration = 240; // 4 horas padrão
        break;
      case 'drying':
        name = 'Secagem ao Toque';
        duration = 30; // 30 minutos padrão
        break;
      case 'induction':
        name = 'Tempo de Indução';
        duration = 15; // 15 minutos padrão
        break;
    }

    const newTimer: Timer = {
      id: Date.now().toString(),
      name,
      startTime: new Date(),
      duration,
      type,
      isActive: true,
    };

    setTimers([...timers, newTimer]);
  };

  const stopTimer = (id: string) => {
    setTimers(timers.map(timer => 
      timer.id === id ? { ...timer, isActive: false } : timer
    ));
  };

  const removeTimer = (id: string) => {
    Alert.alert(
      'Confirmar',
      'Deseja remover este cronômetro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => {
            setTimers(timers.filter(timer => timer.id !== id));
          },
        },
      ]
    );
  };

  const getRemainingTime = (timer: Timer): number => {
    if (!timer.isActive) return 0;
    return calculateRemainingPotLife(timer.startTime, timer.duration);
  };

  const getTimerColor = (timer: Timer): string => {
    const remaining = getRemainingTime(timer);
    const percentage = (remaining / timer.duration) * 100;
    
    if (percentage > 50) return '#4CAF50'; // Verde
    if (percentage > 20) return '#FF9800'; // Laranja
    return '#f44336'; // Vermelho
  };

  const getTimerIcon = (type: string): keyof typeof Ionicons.glyphMap => {
    switch (type) {
      case 'potlife': return 'flask';
      case 'drying': return 'time';
      case 'induction': return 'hourglass';
      default: return 'timer';
    }
  };

  const clearAllTimers = () => {
    Alert.alert(
      'Confirmar',
      'Deseja limpar todos os cronômetros?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar Todos',
          style: 'destructive',
          onPress: () => setTimers([]),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Controle de Tempo</Text>
          <Text style={styles.subtitle}>
            Monitore pot-life, indução e tempos de secagem
          </Text>
        </View>

        {/* Botões para adicionar timers */}
        <View style={styles.addButtonsContainer}>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: '#9C27B0' }]}
            onPress={() => addTimer('potlife')}
          >
            <Ionicons name="flask" size={20} color="white" />
            <Text style={styles.addButtonText}>Pot-life</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: '#2196F3' }]}
            onPress={() => addTimer('drying')}
          >
            <Ionicons name="time" size={20} color="white" />
            <Text style={styles.addButtonText}>Secagem</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: '#FF9800' }]}
            onPress={() => addTimer('induction')}
          >
            <Ionicons name="hourglass" size={20} color="white" />
            <Text style={styles.addButtonText}>Indução</Text>
          </TouchableOpacity>
        </View>

        {/* Lista de timers */}
        {timers.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="timer-outline" size={64} color="#ccc" />
            <Text style={styles.emptyStateText}>Nenhum cronômetro ativo</Text>
            <Text style={styles.emptyStateSubtext}>
              Adicione um cronômetro usando os botões acima
            </Text>
          </View>
        ) : (
          <View style={styles.timersContainer}>
            {timers.map((timer) => {
              const remainingTime = getRemainingTime(timer);
              const isExpired = remainingTime <= 0 && timer.isActive;
              const color = getTimerColor(timer);

              return (
                <View key={timer.id} style={[styles.timerCard, isExpired && styles.expiredCard]}>
                  <View style={styles.timerHeader}>
                    <View style={styles.timerInfo}>
                      <View style={[styles.timerIcon, { backgroundColor: color }]}>
                        <Ionicons name={getTimerIcon(timer.type)} size={20} color="white" />
                      </View>
                      <View style={styles.timerDetails}>
                        <Text style={styles.timerName}>{timer.name}</Text>
                        <Text style={styles.timerStartTime}>
                          Iniciado às {timer.startTime.toLocaleTimeString('pt-BR', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => removeTimer(timer.id)}
                    >
                      <Ionicons name="close" size={20} color="#666" />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.timerProgress}>
                    {timer.isActive ? (
                      isExpired ? (
                        <View style={styles.expiredContainer}>
                          <Text style={styles.expiredText}>⚠️ TEMPO ESGOTADO</Text>
                          <TouchableOpacity
                            style={styles.stopButton}
                            onPress={() => stopTimer(timer.id)}
                          >
                            <Text style={styles.stopButtonText}>Parar Alerta</Text>
                          </TouchableOpacity>
                        </View>
                      ) : (
                        <View style={styles.activeContainer}>
                          <Text style={[styles.remainingTime, { color }]}>
                            {formatTime(remainingTime)} restantes
                          </Text>
                          <View style={styles.progressBar}>
                            <View 
                              style={[
                                styles.progressFill, 
                                { 
                                  width: `${(remainingTime / timer.duration) * 100}%`,
                                  backgroundColor: color 
                                }
                              ]} 
                            />
                          </View>
                        </View>
                      )
                    ) : (
                      <Text style={styles.stoppedText}>Cronômetro parado</Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {timers.length > 0 && (
          <TouchableOpacity style={styles.clearAllButton} onPress={clearAllTimers}>
            <Ionicons name="trash" size={20} color="#f44336" />
            <Text style={styles.clearAllButtonText}>Limpar Todos</Text>
          </TouchableOpacity>
        )}

        {/* Dicas */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💡 Dicas de Tempo</Text>
          <Text style={styles.tipText}>
            • Pot-life: tempo útil da mistura após preparação
          </Text>
          <Text style={styles.tipText}>
            • Indução: tempo de espera após misturar componentes
          </Text>
          <Text style={styles.tipText}>
            • Secagem: tempo até poder aplicar próxima demão
          </Text>
          <Text style={styles.tipText}>
            • Sempre consulte a ficha técnica do produto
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
  addButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  addButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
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
  timersContainer: {
    marginBottom: 20,
  },
  timerCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
  },
  expiredCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#f44336',
  },
  timerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  timerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  timerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  timerDetails: {
    flex: 1,
  },
  timerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  timerStartTime: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  removeButton: {
    padding: 4,
  },
  timerProgress: {
    marginTop: 8,
  },
  activeContainer: {
    alignItems: 'center',
  },
  remainingTime: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  expiredContainer: {
    alignItems: 'center',
  },
  expiredText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f44336',
    marginBottom: 8,
  },
  stopButton: {
    backgroundColor: '#f44336',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  stopButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  stoppedText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  clearAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f44336',
    marginBottom: 20,
  },
  clearAllButtonText: {
    color: '#f44336',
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