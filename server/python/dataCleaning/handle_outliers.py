import pandas as pd
import sys
import json

def remove_outliers(path):
    df = pd.read_csv(path)
    for col in df.select_dtypes(include=["number"]).columns:
        Q1 = df[col].quantile(0.25)
        Q3 = df[col].quantile(0.75)
        IQR = Q3 - Q1
        df = df[~((df[col] < (Q1 - 1.5 * IQR)) | (df[col] > (Q3 + 1.5 * IQR)))]
    df.to_csv(path, index=False)
    return df.shape[0]

if __name__ == "__main__":
    path = sys.argv[1]
    print(remove_outliers(path))
