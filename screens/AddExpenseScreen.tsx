import { View, Text, Dimensions } from 'react-native'
import React from 'react'
import { BarChart } from 'react-native-chart-kit'
import { useExpenseStore } from '../store/AddExpenseStore';


const screenWidth = Dimensions.get('window').width;


const AddExpenseScreen = () => {

    const { salary, expenses } = useExpenseStore()

      const salaryValue = salary || 0;
  const expenseValue = Array.isArray(expenses)
    ? expenses.reduce((sum, e) => sum + (e.amount || 0), 0)
    : Number(expenses) || 0;

    const data = {
        labels: ['Salary', 'Expenses'],
        datasets: [
            {
                data: [salaryValue, expenseValue],
            },
        ],
    }


    return (
       <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', textAlign: 'center' }}>
        Salary vs Expense Overview
      </Text>

      <BarChart
        data={data}
        width={screenWidth - 32}
        height={240}
        yAxisLabel="₹"
        yAxisSuffix=""
        chartConfig={{
          backgroundColor: '#fff',
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        style={{
          borderRadius: 10,
          marginVertical: 20,
          alignSelf: 'center',
        }}
      />

     
    </View>
    )
}

export default AddExpenseScreen