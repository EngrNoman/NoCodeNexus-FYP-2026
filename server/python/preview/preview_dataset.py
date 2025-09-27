import sys
import pandas as pd
import numpy as np
import json
import os

def preview_dataset(file_path):
    """
    Reads a CSV, TSV, or Excel file, cleans the first 5 rows,
    and returns a JSON string for frontend preview.
    """
    try:
        # Get the file extension
        file_extension = os.path.splitext(file_path)[1].lower()

        # Check for required Excel library
        if file_extension in ['.xlsx', '.xls']:
            try:
                if file_extension == '.xlsx':
                    import openpyxl
                else:
                    import xlrd
            except ImportError as e:
                return json.dumps({
                    "error": f"Missing required library for Excel files: {e}. Please install it using 'pip install {e.name}'."
                })

        # Load the data based on file extension
        if file_extension == '.csv':
            df = pd.read_csv(file_path, encoding='utf-8')
        elif file_extension == '.tsv':
            df = pd.read_csv(file_path, sep='\t', encoding='utf-8')
        elif file_extension in ['.xlsx', '.xls']:
            df = pd.read_excel(file_path, engine=None) 
        else:
            return json.dumps({"error": f"Unsupported file type: {file_extension}. Accepted types are .csv, .tsv, .xlsx, .xls."})

        # Use .head() to get the first 5 rows and create an explicit copy
        preview_df = df.head(30).copy()

        # # Apply data cleaning and normalization
        # for col in preview_df.columns:
        #     cleaned_col = col.strip().replace('\xa0', ' ').replace(' ', '_')
        #     preview_df.rename(columns={col: cleaned_col}, inplace=True)
            
        #     if preview_df[cleaned_col].dtype == 'object':
        #         preview_df[cleaned_col] = preview_df[cleaned_col].str.lower()
        #         preview_df[cleaned_col] = preview_df[cleaned_col].str.strip()
                
        #         try:
        #             preview_df[cleaned_col] = preview_df[cleaned_col].str.replace('$', '', regex=False).str.replace(',', '', regex=False).astype(float)
        #         except (ValueError, TypeError):
        #             pass

        # IMPORTANT FIX: Replace all NaN and Inf values with None
        # This prevents the JSON serialization error (500 Internal Server Error)
        # Replace NaN/Inf with None
        preview_df = preview_df.replace([np.inf, -np.inf, np.nan], None)

# Convert datetime columns to string
        for col in preview_df.select_dtypes(include=['datetime64[ns]', 'datetime64']).columns:
            preview_df[col] = preview_df[col].dt.strftime('%Y-%m-%d')

# Convert DataFrame to list of dicts
        preview_dict = preview_df.to_dict(orient="records")

        # Return a JSON string
        return json.dumps(preview_dict)

    except FileNotFoundError:
        return json.dumps({"error": f"The file at path '{file_path}' was not found."})
    except Exception as e:
        return json.dumps({"error": str(e)})

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No file path provided."}))
    else:
        file_path = sys.argv[1]
        json_output = preview_dataset(file_path)
        print(json_output)