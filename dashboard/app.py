import streamlit as st
import pandas as pd
from backend.health_score import compute_health_score

st.title("Food Health Scoring Dashboard")

# Load data
df = pd.read_csv('../data/foods.csv')
df = compute_health_score(df)

# Sidebar filters
categories = df['product_name'].tolist()
selected = st.sidebar.multiselect("Select Products", categories, default=categories)

filtered_df = df[df['product_name'].isin(selected)]

# Display table
st.dataframe(filtered_df[['product_name','calories','fat','sugar','fiber','protein','health_score']])

# Plot
st.bar_chart(filtered_df.set_index('product_name')['health_score'])
