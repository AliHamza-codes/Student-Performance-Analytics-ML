# merge_data.py - This script combines our two data files into one "Brain" file.
import pandas as pd
import numpy as np
import os

# 1. Locate the files
# We tell the computer to look inside the 'dataset' folder
folder = "dataset"
mat_path = os.path.join(folder, "student-mat.csv")
por_path = os.path.join(folder, "student-por.csv")

def merge():
    print("⏳ Starting the merge process...")

    # 2. Read the files
    # Note: These specific files use a semicolon (;) instead of a comma (,)
    df_mat = pd.read_csv(mat_path, sep=";")
    df_por = pd.read_csv(por_path, sep=";")

    # 3. Combine them
    # We stack the Portuguese data under the Math data
    combined_df = pd.concat([df_mat, df_por], ignore_index=True)

    # 4. Add "Student Portal" Features
    # We create a unique username and password for every student row
    combined_df['username'] = "student" + combined_df.index.astype(str)
    combined_df['password'] = "pass" + combined_df.index.astype(str)

    # 5. Add "Analytics" Features
    # We calculate a 'Final Score' and add a random 'Attendance' rate for the project
    combined_df['final_score'] = (combined_df['G1'] + combined_df['G2'] + combined_df['G3']) / 3
    
    np.random.seed(42) # Keep numbers the same every time we run
    combined_df['attendance_rate'] = np.random.randint(70, 100, size=len(combined_df))

    # 6. Save the Final File
    # This is the file our website will actually use!
    combined_df.to_csv("student_performance_final.csv", index=False)
    
    print(f"✅ Success! Merged {len(combined_df)} student records.")
    print("Created 'student_performance_final.csv' in your main folder.")

if __name__ == "__main__":
    merge()