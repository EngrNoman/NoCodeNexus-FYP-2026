import sys
import pandas as pd
import json

def auto_fix(file_path):
    try:
        df = pd.read_csv(file_path)

        # Fill missing numeric values with mean
        num_cols = df.select_dtypes(include='number').columns
        for col in num_cols:
            df[col].fillna(df[col].mean(), inplace=True)

        # Fill missing categorical values with mode
        cat_cols = df.select_dtypes(include='object').columns
        for col in cat_cols:
            if not df[col].mode().empty:
                df[col].fillna(df[col].mode()[0], inplace=True)

        # Save cleaned data back
        df.to_csv(file_path, index=False)

        return {"success": True, "message": "Auto-fix completed."}

    except Exception as e:
        return {"success": False, "message": str(e)}

if __name__ == "__main__":
    file_path = sys.argv[1]
    result = auto_fix(file_path)
    print(json.dumps(result))
