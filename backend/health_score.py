import pandas as pd

def compute_health_score(df):
    # Normalize each nutrient
    df['calories_norm'] = 1 - (df['calories'] / df['calories'].max())
    df['fat_norm'] = 1 - (df['fat'] / df['fat'].max())
    df['sugar_norm'] = 1 - (df['sugar'] / df['sugar'].max())
    df['fiber_norm'] = df['fiber'] / df['fiber'].max()
    df['protein_norm'] = df['protein'] / df['protein'].max()

    # Weighted sum for Health Score
    df['health_score'] = (
        0.25*df['calories_norm'] +
        0.2*df['fat_norm'] +
        0.2*df['sugar_norm'] +
        0.2*df['fiber_norm'] +
        0.15*df['protein_norm']
    ) * 100

    df['health_score'] = df['health_score'].round(2)
    return df

if __name__ == "__main__":
    df = pd.read_csv('../data/foods.csv')
    df = compute_health_score(df)
    print(df[['product_name', 'health_score']])
