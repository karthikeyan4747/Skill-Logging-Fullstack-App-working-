create schema skillforge;

use skillforge

create table skills(
id int auto_increment primary key,
skill_name varchar(100) not null
);


create table logs(
id int auto_increment primary key,
skill_id int not null,
content varchar(255),
created_at timestamp default current_timestamp,
foreign key (skill_id) references skills(id) on delete cascade
);

select *  from skills;
select *  from logs;




	SELECT logs.*, skills.skill_name AS skill
     FROM logs JOIN skills ON logs.skill_id = skills.id
     ORDER BY created_at DESC;
     
     SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE logs;
TRUNCATE TABLE skills;

SET FOREIGN_KEY_CHECKS = 1;
