# GitHub Sub_branch in Team 

# currently in "main"

1. create sub_branch if the sub_branch does not exist
	Example:
		git checkout -b sub-branch-name -> sub-folder-name 
		
2. go to sub_branch if the sub_branch exists
	Example:
		git checkout sub-branch-name
		
3. go back to main
	Example:
		git checkout main 
		
4. merge sub_branch to main
	Example:
		git merge sub-branch
		

<!-- Using branches in git -->

1. if sub-branch does not exist:
git checkout -b sub-branch

2. if sub-branch exists:
git checkout sub-branch

'''
in sub-branch do some editing
'''

3. add a file or add all
git add file.py or git add .

4. commit the change:
git commit -m 'file.py updated'

5. push to sync to sub-branch:
git push -u origin sub-branch

6. checkout from sub-branch:
git checkout main

7. merge sub-branch with main:
git merge sub-branch

8. push main for sync:
git push -u origin main


<!-- Additional commends -->

9. check current branch (branch with * asterik is the current branch):
git branch

10. delete extra branch after merging with main:
git branch -d sub-branch

11. delelte extran branch before commit:
git branch -D sub-branch
