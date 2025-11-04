import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { useExpenseStore } from '../store/AddExpenseStore'

const HomeScreen = () => {
    const { salary, setSalary, addExpense, getTotalExpense, getRemaining, expenses,clearAll } = useExpenseStore();

    const [salaryInput, setSalaryInput] = useState("");
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    const handleSalary = () => {
        const value = parseFloat(salaryInput);
        if (!isNaN(value)) {
            setSalary(value);
            setSalaryInput("");
        }
    }

    const handleAddExpense = () => {
        const amt = parseFloat(amount);
        if (!title || isNaN(amt) || !category) return;
        addExpense({
            id: Date.now().toString(),
            title,
            amount: amt,
            category,
            date: new Date().toISOString(),
        })
        setTitle("");
        setAmount("");
        setCategory("");
    }

    

    const getCategoryEmoji = (cat: string): string => {
        const lower = cat.toLowerCase();
        if (lower.includes('food')) return '🍔';
        if (lower.includes('travel') || lower.includes('transport')) return '🚗';
        if (lower.includes('shopping')) return '🛍️';
        if (lower.includes('entertainment')) return '🎬';
        if (lower.includes('health')) return '🏥';
        if (lower.includes('rent') || lower.includes('house')) return '🏠';
        return '📌';
    }

    return (
        <ScrollView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>💰 Expense Tracker</Text>
                <Text style={styles.headerSubtitle}>Manage your finances smartly</Text>
            </View>

            {/* Stats Cards */}
            <View style={styles.statsContainer}>
                <View style={[styles.statCard, styles.salaryCard]}>
                    <Text style={styles.statEmoji}>💵</Text>
                    <Text style={styles.statLabel}>Salary</Text>
                    <Text style={styles.statValue}>₹{salary.toLocaleString()}</Text>
                </View>

                <View style={[styles.statCard, styles.expenseCard]}>
                    <Text style={styles.statEmoji}>💸</Text>
                    <Text style={styles.statLabel}>Expenses</Text>
                    <Text style={styles.statValue}>₹{getTotalExpense().toLocaleString()}</Text>
                </View>

                <View style={[styles.statCard, styles.remainingCard]}>
                    <Text style={styles.statEmoji}>💎</Text>
                    <Text style={styles.statLabel}>Remaining</Text>
                    <Text style={styles.statValue}>₹{getRemaining().toLocaleString()}</Text>
                </View>
            </View>

            {/* Salary Input Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>💼 Set Monthly Salary</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        value={salaryInput}
                        onChangeText={setSalaryInput}
                        placeholder="Enter your salary (e.g., 50000)"
                        placeholderTextColor="#999"
                        keyboardType="numeric"
                        style={styles.input}
                    />
                </View>
                <TouchableOpacity style={styles.primaryButton} onPress={handleSalary}>
                    <Text style={styles.buttonText}>Set Salary</Text>
                </TouchableOpacity>
            </View>

            {/* Add Expense Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>➕ Add New Expense</Text>
                
                <View style={styles.inputContainer}>
                    <TextInput
                        value={title}
                        onChangeText={setTitle}
                        placeholder="Expense title (e.g., Groceries)"
                        placeholderTextColor="#999"
                        style={styles.input}
                    />
                </View>

                <View style={styles.row}>
                    <View style={[styles.inputContainer, styles.halfInput]}>
                        <TextInput
                            value={amount}
                            onChangeText={setAmount}
                            placeholder="Amount"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                            style={styles.input}
                        />
                    </View>
                    <View style={[styles.inputContainer, styles.halfInput]}>
                        <TextInput
                            value={category}
                            onChangeText={setCategory}
                            placeholder="Category"
                            placeholderTextColor="#999"
                            style={styles.input}
                        />
                    </View>
                </View>

                <TouchableOpacity style={styles.secondaryButton} onPress={handleAddExpense}>
                    <Text style={styles.buttonText}>Add Expense</Text>
                </TouchableOpacity>
                 <TouchableOpacity style={styles.secondaryButton} onPress={clearAll}>
                    <Text style={styles.buttonText}>Clear All Expense</Text>
                </TouchableOpacity>
            </View>

            {/* Expenses List */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>📊 Recent Expenses</Text>
                {expenses.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyEmoji}>📭</Text>
                        <Text style={styles.emptyText}>No expenses yet</Text>
                        <Text style={styles.emptySubtext}>Add your first expense to get started</Text>
                    </View>
                ) : (
                    <FlatList
                        data={expenses}
                        keyExtractor={(item) => item.id}
                        scrollEnabled={false}
                        renderItem={({ item }) => (
                            <View style={styles.expenseCard}>
                                <View style={styles.expenseIcon}>
                                    <Text style={styles.expenseEmoji}>{getCategoryEmoji(item.category)}</Text>
                                </View>
                                <View style={styles.expenseDetails}>
                                    <Text style={styles.expenseTitle}>{item.title}</Text>
                                    <Text style={styles.expenseCategory}>{item.category}</Text>
                                </View>
                                <View style={styles.expenseAmount}>
                                    <Text style={styles.expenseValue}>₹{item.amount.toLocaleString()}</Text>
                                </View>
                            </View>
                        )}
                    />
                )}
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        backgroundColor: '#6366f1',
        paddingTop: 60,
        paddingBottom: 30,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 5,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#e0e7ff',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginTop: -20,
        marginBottom: 20,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 16,
        marginHorizontal: 5,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    salaryCard: {
        borderLeftWidth: 4,
        borderLeftColor: '#10b981',
    },
    expenseCard: {
        borderLeftWidth: 4,
        borderLeftColor: '#ef4444',
    },
    remainingCard: {
        borderLeftWidth: 4,
        borderLeftColor: '#3b82f6',
    },
    statEmoji: {
        fontSize: 24,
        marginBottom: 5,
    },
    statLabel: {
        fontSize: 11,
        color: '#6b7280',
        fontWeight: '600',
        marginBottom: 3,
    },
    statValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    section: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginBottom: 20,
        padding: 20,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: 15,
    },
    inputContainer: {
        marginBottom: 12,
    },
    input: {
        backgroundColor: '#f9fafb',
        borderWidth: 1,
        borderColor: '#e5e7eb',
        borderRadius: 12,
        padding: 14,
        fontSize: 15,
        color: '#1f2937',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    halfInput: {
        flex: 1,
        marginHorizontal: 5,
    },
    primaryButton: {
        backgroundColor: '#6366f1',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 8,
        shadowColor: '#6366f1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    secondaryButton: {
        backgroundColor: '#10b981',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 8,
        shadowColor: '#10b981',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    expenseTemCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f9fafb',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#6366f1',
    },
    expenseIcon: {
        width: 50,
        height: 50,
        backgroundColor: '#fff',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    expenseEmoji: {
        fontSize: 24,
    },
    expenseDetails: {
        flex: 1,
    },
    expenseTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 3,
    },
    expenseCategory: {
        fontSize: 13,
        color: '#6b7280',
    },
    expenseAmount: {
        alignItems: 'flex-end',
    },
    expenseValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#ef4444',
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 40,
    },
    emptyEmoji: {
        fontSize: 64,
        marginBottom: 15,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#6b7280',
        marginBottom: 5,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#9ca3af',
    },
});

export default HomeScreen